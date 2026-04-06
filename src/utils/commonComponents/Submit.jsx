import {useFormStatus} from 'react-dom';
export default function Submit({children, ...rest}){
    const {pending} = useFormStatus();
    const button = "font-inherit cursor-pointer bg-[#ffc404] border border-solid border-[#ffc404] text-[#1f1a09] py-2 px-6 rounded-[4px] hover:bg-[#ffab04] hover:border-[#ffab04] active:bg-[#ffab04] active:border-[#ffab04]";

    return (
        <button className={button} type="submit" disabled={pending} {...rest}>
            {pending ? 'Submitting...' : children}
        </button>
    );
}