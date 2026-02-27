import React from "react";
import { generateRandomHexColor } from "../helpers/colorize";

function Btn({ handle }: { handle: () => void }) {

    return (
        <button onClick={handle} style={{ background: generateRandomHexColor() }}>Btn</button>
    )
}


export default React.memo(Btn)
