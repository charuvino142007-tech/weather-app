

import Button from "@mui/material/Button";
import DeleteIcon from "@mui/icons-material/Delete";
import SendIcon from "@mui/icons-material/Send";

function ButtonTest() {
    return (
        <div style={{ margin: "20px 0" }}>
            <h2>Material UI Buttons</h2>

            <Button
                variant="contained"
                color="error"
                startIcon={<DeleteIcon />}
            >
                Delete
            </Button>

            <Button
                variant="contained"
                color="success"
                startIcon={<SendIcon />}
                style={{ marginLeft: "10px" }}
            >
                Submit
            </Button>

            <Button
                variant="outlined"
                disabled
                style={{ marginLeft: "10px" }}
            >
                Disabled
            </Button>
        </div>
    );
}

export default ButtonTest;
