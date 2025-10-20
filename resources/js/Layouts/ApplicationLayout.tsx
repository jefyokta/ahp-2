import { ThemeProvider } from "@/hooks/theme-provider";
import { PropsWithChildren } from "react";



export const ApplicationLayout: React.FC<PropsWithChildren> = ({ children }) => {


    return <ThemeProvider defaultTheme="dark">
        {children}
    </ThemeProvider>
}
