export default function Button({ children, textOnly, className, ...rest }) {
    const textButton = "font-inherit cursor-pointer bg-transparent border-none text-[#ffc404] hover:text-[#ffab04] active:text-[#ffab04]";
    const button = "font-inherit cursor-pointer bg-[#ffc404] border border-solid border-[#ffc404] text-[#1f1a09] py-2 px-6 rounded-[4px] hover:bg-[#ffab04] hover:border-[#ffab04] active:bg-[#ffab04] active:border-[#ffab04]";
    let cssClasses = textOnly ? textButton : button;
    if (children === "Close" || children === "Cancel") {
        cssClasses = "cursor-pointer py-2 px-6 font-inherit bg-gray-200 rounded-[4px] text-[#46443c] hover:text-[#191321] active:text-[#191321]border-8 border-solid border-gray-500 text-[#46443c] hover:text-[#191321] active:text-[#191321] border-[#46443c] hover:border-[#191321] active:border-[#191321]";
    }
    if (className) {
        cssClasses += ` ${className}`;
    }
    return (
        <button 
            {...rest}
            className={cssClasses}
        >
            {children}
        </button>
    );
}