import React, { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import axios from "axios";

function Course() {
  const [categories, setCategories] = useState([]);
  const [courses, setCourses] = useState([]);
  const [active, setActive] = useState(0);

  // Kategoriyalarni olish
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get(
          "http://18.199.221.227:1170/api/course-category/all"
        );
        const data = res.data.data;
        setCategories([{ id: 0, name: "Barcha kurslar" }, ...data]);
      } catch (error) {
        alert(error.message);
      }
    };
    fetchCategories();
  }, []);

  // Kurslarni olish (kategoriya bo‘yicha)
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://18.199.221.227:1170/api/courses", {
          params: active === 0 ? {} : { categoryId: active }, // agar 0 bo‘lsa hammasi
        });
        const data = res.data.data;
        setCourses(data);
      } catch (error) {
        if (error.response && error.response.status === 404) {
        setCourses([]); // kurslarni bo‘shatib qo‘yish
      } else {
        alert("Xatolik yuz berdi: " + error.message);
        console.error("Xatolik:", error.message);
      }
      }
    };
    fetchCourses();
  }, [active]);

  return (
    <section className="w-full py-8">
      <div className="max-w-[1300px] m-auto">
        <div className="mt-[120px]">
          <span className="text-[60px]">
            <strong>Kurslar</strong>
          </span>
        </div>

        {/* Kategoriya tugmalari */}
        <div className="flex flex-wrap gap-4 justify-center py-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-4 py-2 rounded-md border text-sm font-medium transition 
                ${
                  active === cat.id
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-blue-600 border-blue-600 hover:bg-blue-100"
                }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Kurslar ro‘yxati */}
        <div className="flex flex-wrap gap-6 mt-8">
          {courses.length > 0 ? (
            courses.map((course) => (
              <div
                key={course.id}
                className="w-[380px] h-[410px] rounded-sm shadow-lg overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={course.banner}
                    alt={course.about}
                    className="w-full h-[180px] object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-blue-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
                    {course.name}
                  </span>
                </div>

                <div className="p-5">
                  {/* Mentor */}
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={course.mentor?.image || "/default-avatar.png"}
                      alt={course.mentor?.fullName}
                      className="w-10 h-10 rounded-full"
                    />
                    <h3 className="text-gray-700 font-semibold">
                      {course.mentor?.fullName}
                    </h3>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-bold mb-3">{course.name}</h2>

                  {/* Price */}
                  <p className="text-gray-600 mb-1">Kurs narxi:</p>
                  <div className="flex items-center gap-3 justify-between">
                    <span className="text-2xl font-bold">
                      {course.price} UZS
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="w-full text-center py-16 text-gray-500 text-xl font-medium">
              Bu kategoriyada kurs topilmadi 😕
            </div>
          )}
        </div>

        {/* Ko‘proq ko‘rish */}
        <div className="flex justify-center mt-[50px]">
          <Button variant="contained" className="!px-[30px] !py-2 !rounded-2xl">
            Ko‘proq ko‘rish
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Course;
