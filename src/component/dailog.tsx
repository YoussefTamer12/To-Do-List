import { useState } from "react";
import type { ChangeEvent } from "react";
import { Dialog, DialogActions, DialogContent, DialogTitle, Button, TextField, IconButton } from "@mui/material";
import { ModeEditOutlineOutlined } from "@mui/icons-material";
import type { Todo } from "../types";

interface EditDialogProps {
    todo: Todo;
    onUpdate: (todo: Todo) => void;
}

export default function EditDialog({ todo, onUpdate }: EditDialogProps) {
    const [open, setOpen] = useState<boolean>(false);
    const [title, setTitle] = useState<string>(todo.title);
    const [des, setDes] = useState<string>(todo.des);

    const handleSave = () => {
        // تحديث المهمة بالبيانات الجديدة
        onUpdate({ ...todo, title, des });
        setOpen(false);
    };

    return (
        <>
            {/* أيقونة التعديل التي تفتح النافذة */}
            <IconButton className="IconBtn"
                onClick={() => setOpen(true)}
                style={{ color: "#1769aa", background: "white", border: "solid #1769aa 3px", borderRadius: "50%", margin: "3px" }}>
                <ModeEditOutlineOutlined />
            </IconButton>

            {/* نافذة الحوار (Dialog) الخاصة بالتعديل */}
            <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
                <DialogTitle style={{ fontWeight: "bold", color: "#1769aa" }}>
                    Edit Task
                </DialogTitle>
                <DialogContent>
                    <TextField
                        margin="dense"
                        label="Task Title"
                        fullWidth
                        variant="outlined"
                        value={title}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
                        style={{ marginBottom: "15px", marginTop: "10px" }}
                    />
                    <TextField
                        margin="dense"
                        label="Task Description"
                        fullWidth
                        variant="outlined"
                        multiline
                        rows={3}
                        value={des}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setDes(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button variant="outlined" onClick={() => setOpen(false)}>
                        Cancel
                    </Button>
                    <Button variant="contained" onClick={handleSave}>
                        Save Changes
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
