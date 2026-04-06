export default function Input({ id, label, type, placeholder, error,
    ...rest }) {
    const controlClass="my-2 flex flex-col";
    const labelClass="font-bold mb-2";
    const inputClass="w-full max-w-[20rem] font-inherit p-2 rounded-[4px] border border-solid border-[#ccc]";
    const errorClass="text-[#6d0b0b]"
    return (
        <>
            {type === "textarea" && (
                <div className={controlClass}>
                    <label htmlFor={id}
                        className={labelClass}>
                        {label}
                    </label>
                    <textarea
                        id={id}
                        name={id}
                        rows="5"
                        placeholder={placeholder}
                        {...rest}
                    />
                    {error && <p className={errorClass}>{error}</p>}
                </div>
            )}
            {type === "text" && (
                <div className={controlClass}>
                    <label htmlFor={id}
                        className={labelClass}
                    >
                        {label}
                    </label>
                    <input
                        id={id}
                        name={id}
                        type={type}
                        placeholder={placeholder}
                        {...rest}
                        className={inputClass}
                    />
                    {error && <p className={errorClass}>{error}</p>}
                </div>
            )}
            {type === "email" && (
                <div className={controlClass}>
                    <label htmlFor={id}
                        className={labelClass}
                    >
                        {label}
                    </label>
                    <input
                        id={id}
                        name={id}
                        type={type}
                        placeholder={placeholder}
                        pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                        {...rest}
                        className={inputClass}
                    />
                    {error && <p className={errorClass}>{error}</p>}
                </div>
            )}
            {type === "checkbox" && (
                <div className={controlClass}>
                    <label htmlFor={id}
                        className={labelClass}
                    >
                        <input
                            id={id}
                            name={id}
                            type={type}
                            {...rest}
                            className={inputClasse}
                        />
                        {label}
                    </label>
                    {error && <p className={errorClass}>{error}</p>}
                </div>
            )}
        </> 
    );
}