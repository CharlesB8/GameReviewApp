type ButtonProps = {
    title: string;
    disabled?: boolean;
}

function Button({title, disabled}: ButtonProps) {
    return(
        <button disabled={disabled} type="submit" className="bg-orange-500 hover:bg-orange-700 text-black font-bold py-2 px-4 rounded">{title}</button>

    )
}

export default Button;