export default function BlogPost({ title, date, content }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition">
      <h2 className="text-xl font-bold text-pink-700 mb-2">{title}</h2>
      <p className="text-gray-500 text-sm mb-3">{date}</p>
      <p className="text-gray-700 leading-relaxed">{content}</p>
    </div>
  );
}
