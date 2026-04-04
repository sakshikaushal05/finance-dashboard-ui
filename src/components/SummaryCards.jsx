const SummaryCards = ({ summary }) => {
    const cards = [
        {
            title: "Total Balance",
            value: summary.balance,
            helper: "Current net balance",
            highlight: true,
        },
        {
            title: "Total Income",
            value: summary.income,
            helper: "All recorded income",
        },
        {
            title: "Total Expenses",
            value: summary.expenses,
            helper: "All recorded expenses",
        },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-3">
            {cards.map((card) => (
                <div
                    key={card.title}
                    className={`rounded-3xl p-6 shadow-sm transition hover:shadow-md hover:-translate-y-1 ${card.highlight
                            ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white"
                            : "bg-white ring-1 ring-gray-100"
                        }`}
                >
                    <p className="text-sm font-medium text-gray-500">{card.title}</p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
                        ₹ {card.value.toLocaleString()}
                    </h2>
                    <p className="mt-2 text-sm text-gray-400">{card.helper}</p>
                </div>
            ))}
        </div>
    );
};

export default SummaryCards;