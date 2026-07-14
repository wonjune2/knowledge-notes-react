type NoteFormProps = {
    title: string;
    topic: string;
    summary: string;
    content: string;
    errorMessage: string;
    isEditing: boolean;
    onTitleChange: (value: string) => void;
    onTopicChange: (value: string) => void;
    onSummaryChange: (value: string) => void;
    onContentChange: (value: string) => void;
    onSubmit: () => void;
}

function NoteForm({
    title,
    topic,
    summary,
    content,
    errorMessage,
    isEditing,
    onTitleChange,
    onTopicChange,
    onSummaryChange,
    onContentChange,
    onSubmit,
}: NoteFormProps) {
    return (
        <form
            onSubmit={(event) => {
                event.preventDefault();
                onSubmit();
            }}
        >
            <div>
                <label htmlFor="title">제목</label>
                <input
                    id="title"
                    value={title}
                    onChange={(event) => onTitleChange(event.target.value)}
                />
            </div>
            <div>
                <label htmlFor="topic">주제</label>
                <input
                    id="topic"
                    value={topic}
                    onChange={(event) => onTopicChange(event.target.value)}
                />
            </div>
            <div>
                <label htmlFor="content">내용</label>
                <textarea
                    id="content"
                    value={content}
                    onChange={(event) => onContentChange(event.target.value)}
                />
            </div>

            {errorMessage !== "" && <p>{errorMessage}</p>}
            <button type="submit">{isEditing ? "수정 저장" : "노트 추가"}</button>
        </form>
    )
}

export default NoteForm;