"use client"
import { Button } from "./ui/button";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export function ThemeButton(){
    const {theme, setTheme} = useTheme()
    return(
        <Button
         onClick={()=> setTheme(theme ==='light' ? 'dark': 'light')}
         className="rounded-4xl cursor-pointer"
         variant={"outline"}
        >
            {
                theme === 'light' ? <Moon/> : <Sun/>
            }
        </Button>
    )
}