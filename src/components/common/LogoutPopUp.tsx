import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const LogoutPopUp = ({
  showDialog,
  setShowDialog,
  title,
  text,
  onClick,
  isLoading = false,
}: {
  showDialog: boolean;
  setShowDialog: (showDialog: boolean) => void;
  title: string;
  text: string;
  onClick: () => void;
  isLoading?: boolean;
}) => {
  return (
    <Dialog open={showDialog} onOpenChange={setShowDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="mb-2 text-center">{title}</DialogTitle>
          <DialogDescription className="text-center">{text}</DialogDescription>
        </DialogHeader>
        <DialogFooter style={{ flexDirection: "row", justifyContent: "center", gap: "0.8rem" }}>
          <Button className="w-1/4" onClick={onClick} isLoading={isLoading}>
            بله
          </Button>
          <Button className="w-1/4" variant="outline" onClick={() => setShowDialog(false)}>
            انصراف
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default LogoutPopUp;
