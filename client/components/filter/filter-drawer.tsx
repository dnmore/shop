import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { SlidersHorizontal } from "lucide-react"

const categories = ["hats", "sneakers", "jackets", "women", "men"]
export async function FilterDrawer() {
  
  return (
    <Drawer swipeDirection="left">
      <DrawerTrigger
        render={
          <Button variant="ghost">
            <SlidersHorizontal data-icon="inline-start" />
            Categories
          </Button>
        }
      />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle className="text-xl">Categories</DrawerTitle>
        </DrawerHeader>
        <div className="flex flex-col p-2">
          
          {categories.map((category: string) => (
            <Button
              variant="link"
              key={category}
              className="w-full justify-start"
            >
              <Link
                href={`/collections/${category.toLowerCase()}`}
                className="text-sm font-medium text-gray-700 capitalize hover:text-gray-900"
              >
                {category}
              </Link>
            </Button>
          ))}
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button>Close</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
