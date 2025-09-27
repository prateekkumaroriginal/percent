import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusCircle } from "lucide-react";

const Projects = () => {
  return (
    <div className="flex h-full w-full p-4">
      <Tabs defaultValue="active" className="w-full">
        <TabsList>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="closed">Closed</TabsTrigger>
          <TabsTrigger value="on-hold">On Hold</TabsTrigger>
        </TabsList>
        <div className="flex w-full justify-between">
          <h1 className="text-3xl">Projects</h1>
          <div className="flex items-center">
            <Button
              variant="default"
              size="sm"
            >
              <PlusCircle className="size-4"/>
              Add Project
            </Button>
          </div>
        </div>
        {/* TODO: Change these with tables */}
        <TabsContent value="active">Make changes to your account here.</TabsContent>
        <TabsContent value="closed">Change your password here.</TabsContent>
        <TabsContent value="on-hold">THis is on hold tab.</TabsContent>
      </Tabs>
    </div>
  );
}

export default Projects;