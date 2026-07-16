import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useUser } from "../context/UserContext";
import { ProtectedRoute } from "./ProtectedRoute";

vi.mock("../context/UserContext", () => ({
    useUser: vi.fn(),
}));

const mockedUseUser = vi.mocked(useUser);

function renderProtectedRoute() {
    render(
        <MemoryRouter initialEntries={["/private"]}>
            <Routes>
                <Route
                    path="/private"
                    element={
                        <ProtectedRoute>
                            <div>Protected content</div>
                        </ProtectedRoute>
                    }
                />
                <Route path="/auth/login" element={<div>Login page</div>} />
            </Routes>
        </MemoryRouter>,
    );
}

describe("ProtectedRoute", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("renders protected content for an authenticated user", () => {
        mockedUseUser.mockReturnValue({
            user: { id: "user-1", Username: "pixelartist" },
            setUser: vi.fn(),
            isLoading: false,
            isAuthenticated: true,
            login: vi.fn(),
            logout: vi.fn(),
        });

        renderProtectedRoute();

        expect(screen.queryByText("Protected content")).not.toBeNull();
    });

    it("redirects an unauthenticated user to login", () => {
        mockedUseUser.mockReturnValue({
            user: null,
            setUser: vi.fn(),
            isLoading: false,
            isAuthenticated: false,
            login: vi.fn(),
            logout: vi.fn(),
        });

        renderProtectedRoute();

        expect(screen.queryByText("Login page")).not.toBeNull();
    });
});
