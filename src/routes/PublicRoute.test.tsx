import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useUser } from "../context/UserContext";
import { PublicRoute } from "./PublicRoute";

vi.mock("../context/UserContext", () => ({
    useUser: vi.fn(),
}));

const mockedUseUser = vi.mocked(useUser);

function renderPublicRoute() {
    render(
        <MemoryRouter initialEntries={["/auth/login"]}>
            <Routes>
                <Route
                    path="/auth/login"
                    element={
                        <PublicRoute>
                            <div>Login page</div>
                        </PublicRoute>
                    }
                />
                <Route path="/" element={<div>Home page</div>} />
            </Routes>
        </MemoryRouter>,
    );
}

describe("PublicRoute", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("renders public content for an unauthenticated user", () => {
        mockedUseUser.mockReturnValue({
            user: null,
            setUser: vi.fn(),
            isLoading: false,
            isAuthenticated: false,
            login: vi.fn(),
            logout: vi.fn(),
        });

        renderPublicRoute();

        expect(screen.queryByText("Login page")).not.toBeNull();
    });

    it("redirects an authenticated user to the home page", () => {
        mockedUseUser.mockReturnValue({
            user: { id: "user-1", Username: "pixelartist" },
            setUser: vi.fn(),
            isLoading: false,
            isAuthenticated: true,
            login: vi.fn(),
            logout: vi.fn(),
        });

        renderPublicRoute();

        expect(screen.queryByText("Home page")).not.toBeNull();
    });
});
