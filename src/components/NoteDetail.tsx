type NoteDetailProps = {
    topic: string;
    title: string;
    content: string;
    onClose: () => void;
};

function NoteDetail({
    topic,
    title,
    content,
    onClose,
}: NoteDetailProps) {
    return (
        <section>
            <p>{topic}</p>
            <h2>{title}</h2>
            <p>{content}</p>
            <button type="button" onClick={onClose}>
                닫기
            </button>
        </section>
    );
}

export default NoteDetail;