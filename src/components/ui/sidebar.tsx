"use client"

import * as React from "react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronsRight, ChevronsLeft, MoreVertical } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type SidebarContextProps = {
  isExpanded: boolean
  isMobile: boolean
  collapsible: "icon" | "button"
  toggle: () => void
}
const SidebarContext = React.createContext<SidebarContextProps | undefined>(
  undefined
)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }

  return context
}

type SidebarProviderProps = React.PropsWithChildren<{
  defaultExpanded?: boolean
  collapsible?: "icon" | "button"
}>

function SidebarProvider({
  children,
  defaultExpanded = true,
  collapsible = "icon",
}: SidebarProviderProps) {
  const [isExpanded, setIsExpanded] = React.useState(defaultExpanded)
  // TODO: Implement useIsMobile() hook or similar logic
  const isMobile = false

  const toggle = () => {
    setIsExpanded(!isExpanded)
  }

  return (
    <SidebarContext.Provider
      value={{
        isExpanded,
        isMobile,
        collapsible,
        toggle,
      }}
    >
      <TooltipProvider delayDuration={0}>{children}</TooltipProvider>
    </SidebarContext.Provider>
  )
}

const Sidebar = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    collapsible?: "icon" | "button"
  }
>(({ className, collapsible, ...props }, ref) => {
  const { isExpanded, isMobile, collapsible: contextCollapsible } = useSidebar()
  const resolvedCollapsible = collapsible ?? contextCollapsible

  return (
    <div
      ref={ref}
      className={cn(
        "group flex h-screen shrink-0 flex-col bg-sidebar text-sidebar-foreground",
        {
          "transition-[width] duration-300": !isMobile,
          "w-16": !isExpanded,
          "w-64": isExpanded,
        },
        className
      )}
      data-collapsible={resolvedCollapsible}
      {...props}
    />
  )
})
Sidebar.displayName = "Sidebar"

const SidebarHeader = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-2", className)} {...props} />
))
SidebarHeader.displayName = "SidebarHeader"

const SidebarContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex-1 overflow-auto", className)}
    {...props}
  />
))
SidebarContent.displayName = "SidebarContent"

const SidebarFooter = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("mt-auto", className)} {...props} />
))
SidebarFooter.displayName = "SidebarFooter"

const SidebarMenu = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ className, ...props }, ref) => {
  return (
    <ul
      ref={ref}
      className={cn(
        "flex flex-col text-sm text-sidebar-foreground",
        className
      )}
      {...props}
    />
  )
})
SidebarMenu.displayName = "SidebarMenu"

const SidebarMenuItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn("m-0 p-0", className)} {...props} />
))
SidebarMenuItem.displayName = "SidebarMenuItem"

type SidebarMenuButtonProps = React.ComponentProps<typeof Button> & {
  isActive?: boolean
  tooltip?: React.ComponentProps<typeof Tooltip>
}

const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  SidebarMenuButtonProps
>(({ className, isActive, tooltip, ...props }, ref) => {
  const { isExpanded } = useSidebar()
  const Comp = (
    <Button
      ref={ref}
      variant={isActive ? "sidebar-accent" : "sidebar"}
      size="sidebar"
      className={cn(
        "h-10 w-full justify-start",
        {
          "text-sidebar-accent-foreground": isActive,
          "group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:justify-center": true,
        },
        className
      )}
      {...props}
    />
  )

  if (isExpanded) {
    return Comp
  }

  return (
    <Tooltip {...tooltip}>
      <TooltipTrigger asChild>{Comp}</TooltipTrigger>
      <TooltipContent side="right" sideOffset={12}>
        {tooltip?.children}
      </TooltipContent>
    </Tooltip>
  )
})
SidebarMenuButton.displayName = "SidebarMenuButton"

const SidebarTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, ...props }, ref) => {
  const { toggle, isExpanded, collapsible } = useSidebar()

  if (collapsible !== "button") {
    return null
  }

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      className={cn("shrink-0", className)}
      onClick={toggle}
      {...props}
    >
      <ChevronsRight className={cn({ "rotate-180": isExpanded })} />
    </Button>
  )
})
SidebarTrigger.displayName = "SidebarTrigger"

const SidebarInset = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  const { isExpanded, isMobile } = useSidebar()

  return (
    <div
      ref={ref}
      className={cn("flex flex-1 flex-col", {
        "transition-[margin] duration-300": !isMobile,
        "ml-16": !isExpanded,
        "ml-64": isExpanded,
      })}
      {...props}
    />
  )
})
SidebarInset.displayName = "SidebarInset"

export {
    SidebarProvider,
    useSidebar,
    Sidebar,
    SidebarHeader,
    SidebarContent,
    SidebarFooter,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarTrigger,
    SidebarInset
}
