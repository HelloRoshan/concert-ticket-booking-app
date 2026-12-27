import { Outlet } from "react-router";

export default function RootLayout() {
    return (
        <>
            <main className="container mx-auto">
                <Outlet />
            </main>
        </>
    )
}