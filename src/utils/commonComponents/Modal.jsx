import {forwardRef, useEffect, useRef} from "react";
import { createPortal } from "react-dom";

const Modal = forwardRef(({children, onReset, open, cssClass = ''}, ref) => {
    const dialog = useRef();
    // useImperativeHandle(ref, ()=>{
    //     return{
    //         showModal(){
    //             dialog.current.showModal();
    //         },
    //         close(){
    //             if (dialog.current && dialog.current.open) {
    //                 dialog.current.close();
    //             }
    //         }
    //     }
    // });
    useEffect(() => {
        if (open && dialog.current) {
            const modal = dialog.current;
            const timer = setTimeout(() => {
                if(!modal.open){
                    modal.showModal();
                }
            }, 10);
            return () => clearTimeout(timer);
        }
    }, [open]);

    if (!open) return null;
    const newclass ="w-[95%] sm:w-[70%] md:w-[50%] lg:w-[35%] max-w-[500px] shadow-[0_2px_8px_rgba(0,0,0,0.6)] animate-slide-up m-auto p-4 md:p-6 backdrop:bg-black/65 open:animate-slide-in [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[#ffc404] [&::-webkit-scrollbar-thumb]:rounded-full text-[#191321] rounded-lg";

    return createPortal(
        <dialog 
            className={`${newclass} ${cssClass}`} 
            ref={dialog} 
            onClose={onReset}>
            {children}
        </dialog>,
        document.getElementById("root-modal")
    );
});
export default Modal;