
interface ButtonProps{
    type?:'button'|'reset'|'submit';
    text: string;
    onClick?: ()=>void | undefined;
    disabled?: boolean;
}

function Button({type='button', text, onClick, disabled} : ButtonProps){

    return(
        <button type={type} disabled={disabled} onClick={onClick} 
        className="px-6 py-1 rounded-md bg-blue-600 text-white hover:bg-blue-700 ml-2 ms-2">
            {text}
        </button>
    )
}

export default Button;