"use client";
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { IoEllipsisVertical } from "react-icons/io5";
import { FiAlertTriangle } from "react-icons/fi";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

function DeleteCourse({ handleDelete }) {
  const [loading, setLoading] = React.useState(false);

  const handleClick = async () => {
    try {
      setLoading(true);
      await handleDelete();
      toast.success('🗑️ Course deleted', { description: 'The course has been removed.', duration: 2500 });
    } catch (error) {
      toast.error('Failed to delete course. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="p-4 rounded-full hover:bg-gray-200 transition-colors focus:outline-none">
          <IoEllipsisVertical className="text-xl text-gray-600" />
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[400px] border-none bg-white p-0 overflow-hidden rounded-3xl shadow-2xl">
        <div className="p-8 pb-4 flex flex-col items-center text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-2">
            <FiAlertTriangle className="text-3xl text-red-500" />
          </div>
          
          <DialogHeader className="space-y-2">
            <DialogTitle className="text-2xl font-bold text-gray-900 leading-tight">
              Delete Course?
            </DialogTitle>
            <DialogDescription className="text-base text-gray-500 px-2">
              This action was irreversible. This will permanently remove <span className="font-semibold text-gray-700">the course and all its content</span> from your learning portal.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="p-6 pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <DialogClose asChild>
            <Button 
              type="button" 
              variant="secondary" 
              className="w-full h-12 rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold border-none transition-all duration-300"
            >
              Cancel
            </Button>
          </DialogClose>
          
          <Button
            type="button"
            onClick={handleClick}
            disabled={loading}
            className="w-full h-12 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold shadow-lg shadow-red-200 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] relative overflow-hidden"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              "Delete"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default DeleteCourse;