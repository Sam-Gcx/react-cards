import { LinearProgress } from "@mui/material"
import "../css/Note.css";

const CreateNote = ({ textHandler, saveHandler, inputText }) => {
    const charLimit = 100;
    const charLeft = charLimit - inputText.length;
    return (
        <div className="note" styl={{ background: 'rgba(255, 255, 255, 0)' }}>
            <textarea
                cols='10'
                rows='5'
                value={inputText}
                placeholder="Type..."
                onChange={textHandler}
                maxLength={charLimit}
            ></textarea>
            <div className="note-footer">
                <span className="label">{charLeft} left</span>
                <button className="save-btn" onClick={saveHandler}>Save</button>
            </div>
            <LinearProgress className="progress" variant="determinate" value={charLeft} />
        </div>
    )
}
export default CreateNote