"use client"
import { NextUIProvider}   from "@nextui-org/react";
import {ThemeProvider as NextThemesProvider} from "next-themes";
import App from "../App";
import React from "react";
import ErrorBoundary from "@/lib/ErrorBoundary";

export default function Home() {
    return (
        <>
            <ErrorBoundary>
                <NextUIProvider>
                    <NextThemesProvider attribute="class" defaultTheme="dark">
                        <App />
                    </NextThemesProvider>
                </NextUIProvider>
            </ErrorBoundary>
        </>
    )
}

