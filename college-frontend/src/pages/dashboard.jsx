
import React, { useEffect, useState } from "react";
import {
  Users,
  GraduationCap,
  BookOpen,
  Building2
} from "lucide-react";

import {
  studentAPI,
  teacherAPI,
  courseAPI,
  departmentAPI
} from "../services/api";

function Dashboard() {

  const [counts, setCounts] = useState({
    students: 0,
    teachers: 0,
    courses: 0,
    departments: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [students, teachers, courses, departments] =
          await Promise.all([
            studentAPI.getAll(),
            teacherAPI.getAll(),
            courseAPI.getAll(),
            departmentAPI.getAll()
          ]);

        setCounts({
          students: students.data.length,
          teachers: teachers.data.length,
          courses: courses.data.length,
          departments: departments.data.length
        });

      } catch (error) {
        console.error("API Error:", error);
        setError("Unable to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, []);

  const cards = [
    {
      title: "Total Students",
      count: counts.students,
      icon: Users
    },
    {
      title: "Total Teachers",
      count: counts.teachers,
      icon: GraduationCap
    },
    {
      title: "Total Courses",
      count: counts.courses,
      icon: BookOpen
    },
    {
      title: "Departments",
      count: counts.departments,
      icon: Building2
    }
  ];

  return (
    <div className="dashboard">

      <div className="page-heading">
        <h1>Dashboard</h1>
        <p>Welcome to College Management System</p>
      </div>

      {error && <p>{error}</p>}

      <div className="stats-grid">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div className="stat-card" key={card.title}>

              <div>
                <p>{card.title}</p>
                <h2>
                  {loading ? "Loading..." : card.count}
                </h2>
              </div>

              <div className="stat-icon">
                <Icon size={25} />
              </div>

            </div>
          );
        })}

      </div>

      <div className="welcome-card">
        <h2>Welcome to CollegeHub!</h2>
        <p>
          Manage students, teachers, courses and departments
          from one place.
        </p>
      </div>

    </div>
  );
}

export default Dashboard;
