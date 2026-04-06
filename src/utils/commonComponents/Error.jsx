export default function Error({ title, message }) {
    return (
        <div className="w-[90%] max-w-100 mx-auto my-8 p-4 bg-[#f9b8b8] text-[#6d0b0b] rounded-md shadow-[0_1px_6px_rgba(0,0,0,0.3)]">
            <h2 className="m-0">{title}</h2>
            <p className="m-0">{message}</p>
        </div>
    );
}