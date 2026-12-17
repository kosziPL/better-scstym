import { createSignal } from "solid-js";
import repeat from "../../assets/repeat.svg";
import repeatOne from "../../assets/repeat_one.svg";

const state = ["off", "repeat", "repeatOne"] as const;

type RepeatState = typeof state[number];

const imageSrc: Record<RepeatState, string> = {
    off: repeat,
    repeat: repeat,
    repeatOne: repeatOne
}

const [getState, setState] = createSignal<RepeatState>(state[0]);

function Repeat() {
    return (
        <button classList={{
            repeat: true,
            [getState()]: true
        }}
        onClick={changeState}>
            <img src={imageSrc[getState()]} alt="repeat"/>
        </button>
    )
}

function changeState() {
    
    
    let i = 0;
    while (i < state.length && getState() !== state[i]) {
        i++;
    }

    if (i + 1 > state.length - 1) {
        setState(state[0]);
    } else {
        setState(state[i+1]);
    }
}

export default Repeat;