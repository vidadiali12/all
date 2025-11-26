const AdminCard = ({ icon, title, description, onClick }) => (
    <div
        onClick={onClick}
        className="cursor-pointer bg-olive-50 hover:bg-olive-100 transition-all duration-300 rounded-xl px-10 py-[70px]
    shadow-md hover:shadow-lg flex flex-col items-center text-center group w-full"
    >
        <div className="text-olive-700 group-hover:text-olive-900 mb-4">{icon}</div>
        <h2 className="text-xl font-semibold text-olive-800 group-hover:text-olive-900">{title}</h2>
        <p className="text-sm text-olive-600 group-hover:text-olive-700 mt-2">{description}</p>
    </div>
)

export default AdminCard