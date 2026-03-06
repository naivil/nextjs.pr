"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { toast, ToastContainer } from "react-toastify";
import styles from "./page.module.css";

const Icon = ({ name, className }) => {
  const icons = {
    team: (
      <path d="M4 17a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v1a1 1 0 0 1-1 1h-1v-1a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3v1H5a1 1 0 0 1-1-1zm8-7a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-2a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
    ),
    activity: (
      <path d="M3 13h4l2.2-5.2a1 1 0 0 1 1.84.04L13 13h2.4l1.7-3.4a1 1 0 0 1 1.86.2L20 13h1v2h-2a1 1 0 0 1-.93-.63L17 11.96l-1.1 2.2a1 1 0 0 1-.9.54h-2.7a1 1 0 0 1-.94-.66L10.13 10l-1.2 2.86A1 1 0 0 1 8 13.5H3z" />
    ),
    badge: (
      <path d="m12 2 2.6 2.6 3.7.5.5 3.7L21.4 12l-2.6 2.6-.5 3.7-3.7.5L12 21.4l-2.6-2.6-3.7-.5-.5-3.7L2.6 12l2.6-2.6.5-3.7 3.7-.5L12 2Zm0 5.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Z" />
    ),
    user: (
      <path d="M12 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 10.5c4.7 0 8.5 2.2 8.5 5V20a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-1.5c0-2.8 3.8-5 8.5-5Z" />
    ),
    mail: (
      <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm2 .5V8l6 3.8L18 8V6.5l-6 3.8-6-3.8Z" />
    ),
    lock: (
      <path d="M7 10V8a5 5 0 0 1 10 0v2h1a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h1Zm2 0h6V8a3 3 0 1 0-6 0v2Zm3 4a2 2 0 0 1 1 3.7V19h-2v-1.3A2 2 0 0 1 12 14Z" />
    ),
    phone: (
      <path d="M6.7 2.5a2 2 0 0 1 2 .5l2.2 2.2a2 2 0 0 1 .3 2.5l-1 1.5a1 1 0 0 0 .1 1.2l3.5 3.5a1 1 0 0 0 1.2.1l1.5-1a2 2 0 0 1 2.5.3l2.2 2.2a2 2 0 0 1 .5 2A3.5 3.5 0 0 1 18.1 22c-2 0-4.9-1.2-8.2-4.5C6.6 14.2 5.4 11.3 5.4 9.3A3.5 3.5 0 0 1 6.7 2.5Z" />
    ),
    search: (
      <path d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm5.9 10.5 3.1 3.1-1.4 1.4-3.1-3.1 1.4-1.4Z" />
    ),
    edit: (
      <path d="m4 17.3 10.8-10.8 2.7 2.7L6.7 20H4v-2.7ZM16.2 5l1.2-1.2a2 2 0 0 1 2.8 2.8L19 7.8 16.2 5Z" />
    ),
    delete: (
      <path d="M9 3h6l1 2h4v2H4V5h4l1-2Zm1 6h2v8h-2V9Zm4 0h2v8h-2V9ZM7 9h2v8H7V9Z" />
    ),
    spark: (
      <path d="m12 2 1.8 4.7L18.5 8l-4.7 1.3L12 14l-1.8-4.7L5.5 8l4.7-1.3L12 2Zm7 13 1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5ZM5 14l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
    ),
  };

  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {icons[name]}
    </svg>
  );
};

const Page = () => {
  const [user, setUser] = useState({});
  const [list, setList] = useState([]);
  const [searchData, setSearchData] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const tableStyles = {
    table: {
      style: {
        backgroundColor: "transparent",
      },
    },
    headRow: {
      style: {
        minHeight: "56px",
        backgroundColor: "#e9edf3",
        borderBottom: "1px solid #c8d2de",
      },
    },
    headCells: {
      style: {
        color: "#2e3d4f",
        fontSize: "0.77rem",
        fontWeight: 700,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
      },
    },
    rows: {
      style: {
        minHeight: "62px",
        backgroundColor: "#f7f9fc",
        borderBottom: "1px solid #d9e1eb",
        "&:hover": {
          backgroundColor: "#eef3f9",
        },
      },
    },
    cells: {
      style: {
        color: "#1f2b3a",
        fontSize: "0.92rem",
      },
    },
    pagination: {
      style: {
        minHeight: "58px",
        backgroundColor: "#f5f8fb",
        borderTop: "1px solid #d0d9e4",
      },
    },
  };

  const columns = [
    {
      name: "Sr. No",
      cell: (_, index) => (currentPage - 1) * rowsPerPage + index + 1,
      width: "95px",
    },
    {
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: "Email",
      selector: (row) => row.email,
      grow: 1.5,
    },
    {
      name: "Password",
      selector: (row) => row.password,
    },
    {
      name: "Phone",
      selector: (row) => row.phone,
    },
    {
      name: "Action",
      cell: (row) => (
        <div className={styles.actionGroup}>
          <button
            type="button"
            className={`${styles.actionButton} ${styles.editButton}`}
            onClick={() => handleEdit(row._id)}
          >
            <Icon name="edit" className={styles.actionIcon} />
            Edit
          </button>
          <button
            type="button"
            className={`${styles.actionButton} ${styles.deleteButton}`}
            onClick={() => handleDelete(row._id)}
          >
            <Icon name="delete" className={styles.actionIcon} />
            Delete
          </button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { _id, ...payload } = user;

      if (_id) {
        await axios.patch(`/api/users/${_id}`, payload);
        toast.success("User updated successfully.");
      } else {
        await axios.post("/api/users", payload);
        toast.success("User created successfully.");
      }

      setUser({});
      setSearchValue("");
      setSearchData([]);
      setCurrentPage(1);
      getAllUsers();
    } catch (error) {
      console.log(error.message);
      toast.error("User not saved.");
    }
  };

  const getAllUsers = async () => {
    try {
      const res = await axios.get("/api/users");
      setList(res.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`/api/users/${id}`);
      toast.success(`${res.data.name} deleted.`);
      getAllUsers();
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleEdit = async (id) => {
    try {
      const res = await axios.get(`/api/users/${id}`);
      setUser(res.data || {});
    } catch (error) {
      console.log(error.message);
      toast.error("Unable to load user.");
    }
  };

  const handleSearch = (e) => {
    const { value } = e.target;
    setSearchValue(value);
    setCurrentPage(1);
    const newData = list.filter((item) => item.name.toLowerCase().includes(value.toLowerCase()));
    setSearchData(newData);
  };

  const tableData = searchData.length > 0 || searchValue.length !== 0 ? searchData : list;

  return (
    <>
      <main className={styles.page}>
        <div className={styles.surfaceGlow} />
        <div className={styles.wrapper}>
          <header className={styles.hero}>
            <div className={styles.heroTitleBlock}>
              <span className={styles.eyebrow}>
                <Icon name="spark" className={styles.eyebrowIcon} />
                Enterprise User Operations
              </span>
              <h1 className={styles.title}>Company User Management Hub</h1>
              <p className={styles.subtitle}>
                Manage records with a modern operational UI designed for productivity and clean data workflows.
              </p>
            </div>

            <div className={styles.heroStats}>
              <article className={styles.statCard}>
                <span>
                  <Icon name="team" className={styles.statIcon} />
                  Total Users
                </span>
                <strong>{list.length}</strong>
              </article>
              <article className={styles.statCard}>
                <span>
                  <Icon name="badge" className={styles.statIcon} />
                  Form Mode
                </span>
                <strong>{user._id ? "Editing" : "Creating"}</strong>
              </article>
              <article className={styles.statCard}>
                <span>
                  <Icon name="activity" className={styles.statIcon} />
                  Visible Rows
                </span>
                <strong>{tableData.length}</strong>
              </article>
            </div>
          </header>

          <section className={styles.grid}>
            <article className={`${styles.card} ${styles.formCard}`}>
              <div className={styles.cardHead}>
                <h2>{user._id ? "Edit User Profile" : "Create New User"}</h2>
                <p>Complete each field and submit to update MongoDB records.</p>
              </div>

              <form method="post" onSubmit={handleSubmit} className={styles.form}>
                <label htmlFor="name" className={styles.fieldLabel}>
                  <Icon name="user" className={styles.fieldIcon} />
                  Name
                </label>
                <input
                  type="text"
                  className={styles.input}
                  onChange={handleChange}
                  value={user.name || ""}
                  name="name"
                  id="name"
                  placeholder="Enter full name"
                />

                <label htmlFor="email" className={styles.fieldLabel}>
                  <Icon name="mail" className={styles.fieldIcon} />
                  Email
                </label>
                <input
                  type="email"
                  className={styles.input}
                  onChange={handleChange}
                  value={user.email || ""}
                  name="email"
                  id="email"
                  placeholder="name@company.com"
                />

                <label htmlFor="password" className={styles.fieldLabel}>
                  <Icon name="lock" className={styles.fieldIcon} />
                  Password
                </label>
                <input
                  type="password"
                  className={styles.input}
                  onChange={handleChange}
                  value={user.password || ""}
                  name="password"
                  id="password"
                  placeholder="Create secure password"
                />

                <label htmlFor="phone" className={styles.fieldLabel}>
                  <Icon name="phone" className={styles.fieldIcon} />
                  Phone
                </label>
                <input
                  type="tel"
                  className={styles.input}
                  onChange={handleChange}
                  value={user.phone || ""}
                  name="phone"
                  id="phone"
                  placeholder="Enter phone number"
                />

                <button type="submit" className={styles.submitButton}>
                  {user._id ? "Update User" : "Create User"}
                </button>
              </form>
            </article>

            <article className={`${styles.card} ${styles.tableCard}`}>
              <div className={styles.cardHeadRow}>
                <div>
                  <h2>User Directory</h2>
                  <p>Search users by name and manage records directly from the table.</p>
                </div>
                <form method="post" className={styles.searchForm}>
                  <div className={styles.searchWrap}>
                    <Icon name="search" className={styles.searchIcon} />
                    <input
                      type="search"
                      onChange={handleSearch}
                      value={searchValue}
                      className={styles.searchInput}
                      placeholder="Search by user name"
                    />
                  </div>
                </form>
              </div>

              <div className={styles.tableWrap}>
                <DataTable
                  data={tableData}
                  columns={columns}
                  pagination
                  paginationPerPage={5}
                  paginationRowsPerPageOptions={[5, 10, 15]}
                  onChangePage={(page) => setCurrentPage(page)}
                  onChangeRowsPerPage={(newRowsPerPage, page) => {
                    setRowsPerPage(newRowsPerPage);
                    setCurrentPage(page);
                  }}
                  title=""
                  customStyles={tableStyles}
                />
              </div>
            </article>
          </section>
        </div>
      </main>

      <ToastContainer
        position="top-right"
        autoClose={3500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  );
};

export default Page;
