type TopicFilterProps = {
    topics: string[];
    selectedTopic: string;
    onSelectTopic: (topic: string) => void;
};

function TopicFilter({
    topics,
    selectedTopic,
    onSelectTopic,
}: TopicFilterProps) {
    return (
        <section>
            {topics.map((topic) => (
                <button
                    key={topic}
                    type="button"
                    aria-pressed={selectedTopic === topic}
                    onClick={() => onSelectTopic(topic)}
                >
                    {topic}
                </button>
            ))}
        </section>
    );
}

export default TopicFilter;