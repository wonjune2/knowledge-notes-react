type NoteCardProps = {
    title: string;
    topic: string;
    summary: string;
    onReadMore: () => void;
    onDelete: () => void;
    onEdit: () => void;
};

function NoteCard({ title, topic, summary, onReadMore, onDelete, onEdit }: NoteCardProps) {
    return (
        <article>
            <p>{topic}</p>
            <h2>{title}</h2>
            <p>{summary}</p>
            <button type="button" onClick={onReadMore}>자세히 보기</button>
            <button type="button" onClick={onDelete}>삭제</button>
            <button type="button" onClick={onEdit}>수정</button>
        </article>
    );
}

export default NoteCard;