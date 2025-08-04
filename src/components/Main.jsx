import React, { Component } from "react";

export default class Main extends Component {
  state = {
    isOpen: false,
    search: "",
    title: "",
    description: "",
    data: [],
    updatingItem: null,
  };

  toggleModal = () => {
    this.setState({
      isOpen: !this.state.isOpen,
      title: "",
      description: "",
      updatingItem: null,
    });
  };

  handleSearchChange = (e) => {
    this.setState({ search: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { title, description, data, updatingItem } = this.state;

    if (updatingItem) {
      const updatedData = data.map((item) =>
        item.id === updatingItem.id ? { ...item, title, description } : item
      );
      this.setState({ data: updatedData });
    } else {
      const newTodo = {
        id: Date.now(),
        title,
        description,
      };
      this.setState({ data: [...data, newTodo] });
    }
    this.toggleModal();
  };

  handleDelete = (id) => {
    this.setState({ data: this.state.data.filter((item) => item.id !== id) });
  };

  handleUpdate = (item) => {
    this.setState({
      isOpen: true,
      updatingItem: item,
      title: item.title,
      description: item.description,
    });
  };

  render() {
    const { search, data, isOpen, title, description } = this.state;
    const filteredData = data.filter(
      (item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase())
    );

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight drop-shadow">
              Foydalanuvchilar ro‘yxati
            </h1>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="text"
                placeholder="Qidirish..."
                value={search}
                onChange={this.handleSearchChange}
                className="px-5 py-2 w-full md:w-72 rounded-full border border-gray-300 bg-white shadow-md focus:ring-2 focus:ring-purple-400 outline-none transition"
              />
              <button
                onClick={this.toggleModal}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full font-semibold shadow-lg transition"
              >
                + Yangi
              </button>
            </div>
          </div>

          <div className="overflow-x-auto shadow-xl rounded-3xl border border-gray-200 bg-white/60 backdrop-blur-xl">
            <table className="w-full text-sm md:text-base text-gray-800">
              <thead className="bg-white/70 rounded-t-3xl">
                <tr className="text-left font-semibold border-b border-gray-300">
                  <th className="p-4">#</th>
                  <th className="p-4">Ism</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Amallar</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="text-center py-8 text-gray-500 italic"
                    >
                      Ma'lumot topilmadi
                    </td>
                  </tr>
                ) : (
                  filteredData.map((item, index) => (
                    <tr
                      key={item.id}
                      className="hover:bg-white/40 transition border-b border-gray-200"
                    >
                      <td className="p-4">{index + 1}</td>
                      <td className="p-4 font-medium">{item.title}</td>
                      <td className="p-4 text-blue-600">{item.description}</td>
                      <td className="p-4 flex gap-2">
                        <button
                          onClick={() => this.handleUpdate(item)}
                          className="bg-green-100 hover:bg-green-200 text-green-800 px-4 py-1 rounded-full text-sm transition shadow"
                        >
                          Tahrirlash
                        </button>
                        <button
                          onClick={() => this.handleDelete(item.id)}
                          className="bg-red-100 hover:bg-red-200 text-red-800 px-4 py-1 rounded-full text-sm transition shadow"
                        >
                          O‘chirish
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {isOpen && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white/80 border border-white shadow-2xl rounded-3xl w-full max-w-lg p-8 relative backdrop-blur-xl animate-fade-in transition">
              <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
                {this.state.updatingItem
                  ? "Foydalanuvchini tahrirlash"
                  : "Yangi foydalanuvchi qo‘shish"}
              </h2>
              <form className="space-y-5" onSubmit={this.handleSubmit}>
                <div>
                  <label className="text-gray-700 text-sm">Ism</label>
                  <input
                    type="text"
                    placeholder="Ismingiz"
                    value={title}
                    onChange={(e) => this.setState({ title: e.target.value })}
                    className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-400 transition outline-none"
                  />
                </div>
                <div>
                  <label className="text-gray-700 text-sm">Email</label>
                  <input
                    type="email"
                    placeholder="Email manzilingiz"
                    value={description}
                    onChange={(e) =>
                      this.setState({ description: e.target.value })
                    }
                    className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-400 transition outline-none"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={this.toggleModal}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-5 py-2 rounded-full transition"
                  >
                    Bekor
                  </button>
                  <button
                    type="submit"
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full font-semibold shadow-md transition"
                  >
                    Saqlash
                  </button>
                </div>
              </form>
              <button
                onClick={this.toggleModal}
                className="absolute top-3 right-4 text-2xl text-gray-600 hover:text-gray-800"
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }
}
