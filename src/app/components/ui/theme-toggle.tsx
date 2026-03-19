"use client"

import * as React from "react"
import { Palette, Sun, Moon, Zap, PaintBucket } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTheme } from "@/app/context/ThemeContext"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="h-10 w-10 px-0 relative">
          {theme === 'light' && <Sun className="h-5 w-5" />}
          {theme === 'dark' && <Moon className="h-5 w-5" />}
          {theme === 'neon' && <Zap className="h-5 w-5 animate-pulse" />}
          {theme === 'rainbow' && <Palette className="h-5 w-5 animate-spin" />}
          <span className="sr-only">Select theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem 
          onClick={() => setTheme('light')} 
          className="justify-start gap-3 cursor-pointer hover:bg-gradient-to-r hover:from-yellow-400/20 hover:to-orange-400/20"
        >
          <Sun className="h-4 w-4" />
          <span>Light</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setTheme('dark')} 
          className="justify-start gap-3 cursor-pointer hover:bg-gradient-to-r hover:from-slate-400/20 hover:to-slate-600/20"
        >
          <Moon className="h-4 w-4" />
          <span>Dark</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setTheme('neon')} 
          className="justify-start gap-3 cursor-pointer hover:bg-gradient-to-r hover:from-purple-500/30 hover:to-pink-500/30 border-l-4 border-purple-400"
        >
          <Zap className="h-4 w-4 text-purple-400 animate-pulse" />
          <span>Neon</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setTheme('rainbow')} 
          className="justify-start gap-3 cursor-pointer hover:bg-gradient-to-r hover:from-red-400/30 hover:to-violet-400/30 border-l-4 border-indigo-400"
        >
          <Palette className="h-4 w-4 animate-spin text-indigo-400" />
          <span>Rainbow</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

