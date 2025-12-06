import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:5000/api/students';

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  
  // State cho modal chỉnh sửa
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");
  const [editClass, setEditClass] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL);
      setStudents(response.data);
    } catch (error) {
      console.error("Lỗi khi fetch danh sách:", error);
    }
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    const newStu = { name, age: Number(age), class: stuClass };

    axios.post(API_URL, newStu)
      .then(res => {
        console.log("Đã thêm:", res.data);
        // Cập nhật state students để hiển thị luôn học sinh mới
        setStudents(prev => [...prev, res.data]);
        // Xóa nội dung form sau khi thêm thành công
        setName("");
        setAge("");
        setStuClass("");
      })
      .catch(err => console.error("Lỗi khi thêm:", err));
  };

  const handleEditClick = (student) => {
    setEditingStudent(student);
    setEditName(student.name);
    setEditAge(student.age);
    setEditClass(student.class);
    setIsEditModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsEditModalOpen(false);
    setEditingStudent(null);
    setEditName("");
    setEditAge("");
    setEditClass("");
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    axios.put(`${API_URL}/${editingStudent._id}`, {
      name: editName,
      age: Number(editAge),
      class: editClass
    })
      .then(res => {
        console.log("Đã cập nhật:", res.data);
        // Cập nhật danh sách học sinh
        setStudents(prev => prev.map(s => 
          s._id === editingStudent._id ? res.data : s
        ));
        handleCloseModal();
      })
      .catch(err => console.error("Lỗi khi cập nhật:", err));
  };

  const handleDelete = (student) => {
    if (!window.confirm(`Bạn có chắc muốn xóa học sinh ${student.name} này?`)) return;

    axios.delete(`${API_URL}/${student._id}`)
      .then(res => {
        console.log(res.data.message);
        // Xóa học sinh khỏi danh sách
        setStudents(prevList => prevList.filter(s => s._id !== student._id));
      })
      .catch(err => console.error("Lỗi khi xóa:", err));
  };

  return (
    <div className="container">
      <h1>Danh sách học sinh</h1>

      {/* Form thêm học sinh */}
      <form onSubmit={handleAddStudent} className="add-form">
        <h2>Thêm học sinh mới</h2>
        <div className="form-group">
          <input
            type="text"
            placeholder="Họ tên"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="number"
            placeholder="Tuổi"
            value={age}
            onChange={e => setAge(e.target.value)}
            required
            min="1"
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            placeholder="Lớp"
            value={stuClass}
            onChange={e => setStuClass(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Thêm học sinh
        </button>
      </form>

      {/* Ô tìm kiếm và nút sắp xếp */}
      {students.length > 0 && (
        <div className="controls-container">
          <div className="search-container">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Tìm kiếm theo tên..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="search-input"
              />
              {searchTerm && (
                <button
                  className="search-clear"
                  onClick={() => setSearchTerm("")}
                  title="Xóa tìm kiếm"
                >
                  ×
                </button>
              )}
            </div>
            {searchTerm && (
              <div className="search-info">
                {(() => {
                  const filteredCount = students.filter(s => 
                    s.name.toLowerCase().includes(searchTerm.toLowerCase())
                  ).length;
                  return filteredCount > 0 
                    ? `Tìm thấy ${filteredCount} học sinh`
                    : `Không tìm thấy học sinh nào`;
                })()}
              </div>
            )}
          </div>
          <button
            onClick={() => setSortAsc(prev => !prev)}
            className="sort-btn"
            title={sortAsc ? "Sắp xếp Z → A" : "Sắp xếp A → Z"}
          >
            {sortAsc ? '↑ A → Z' : '↓ Z → A'}
          </button>
        </div>
      )}

      {/* Lọc và sắp xếp danh sách học sinh */}
      {(() => {
        // Lọc danh sách theo từ khóa tìm kiếm
        const filteredStudents = students.filter(s => 
          s.name.toLowerCase().includes(searchTerm.toLowerCase())
        );

        // Sắp xếp danh sách đã lọc
        const sortedStudents = [...filteredStudents].sort((a, b) => {
          const nameA = a.name.toLowerCase();
          const nameB = b.name.toLowerCase();
          if (nameA < nameB) return sortAsc ? -1 : 1;
          if (nameA > nameB) return sortAsc ? 1 : -1;
          return 0;
        });

        if (students.length === 0) {
          return <p className="no-data">Chưa có học sinh nào</p>;
        }

        if (filteredStudents.length === 0) {
          return <p className="no-data">Không tìm thấy học sinh nào với từ khóa "{searchTerm}"</p>;
        }

        return (
          <table className="students-table">
            <thead>
              <tr>
                <th>Họ tên</th>
                <th>Tuổi</th>
                <th>Lớp</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {sortedStudents.map(student => (
                <tr key={student._id}>
                  <td>{student.name}</td>
                  <td>{student.age}</td>
                  <td>{student.class}</td>
                  <td>
                    <button 
                      onClick={() => handleEditClick(student)}
                      className="btn btn-edit"
                    >
                      Sửa
                    </button>
                    <button 
                      onClick={() => handleDelete(student)}
                      className="btn btn-delete"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        );
      })()}

      {/* Modal chỉnh sửa */}
      {isEditModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Chỉnh sửa thông tin học sinh</h2>
              <button className="modal-close" onClick={handleCloseModal}>×</button>
            </div>
            <form onSubmit={handleUpdate} className="modal-form">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Họ tên"
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="number"
                  placeholder="Tuổi"
                  value={editAge}
                  onChange={e => setEditAge(e.target.value)}
                  required
                  min="1"
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Lớp"
                  value={editClass}
                  onChange={e => setEditClass(e.target.value)}
                  required
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  Cập nhật
                </button>
                <button 
                  type="button" 
                  onClick={handleCloseModal}
                  className="btn btn-cancel"
                >
                  Hủy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
