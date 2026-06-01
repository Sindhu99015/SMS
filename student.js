function addStudent() {

    const student = {
        studentId: document.getElementById("studentId").value,
        studentName: document.getElementById("studentName").value,
        dob: document.getElementById("dob").value,
        gender: document.getElementById("gender").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        fatherName: document.getElementById("fatherName").value,
        motherName: document.getElementById("motherName").value,
        address1: document.getElementById("address1").value,
        address2: document.getElementById("address2").value,
        english: Number(document.getElementById("english").value),
        maths: Number(document.getElementById("maths").value),
        cs: Number(document.getElementById("cs").value),
        science: Number(document.getElementById("science").value),
        social: Number(document.getElementById("social").value)
    };

    student.total =
        student.english +
        student.maths +
        student.cs +
        student.science +
        student.social;

    student.percentage = (student.total / 500) * 100;

    if (student.percentage >= 90)
        student.grade = "A+";
    else if (student.percentage >= 75)
        student.grade = "A";
    else if (student.percentage >= 60)
        student.grade = "B";
    else if (student.percentage >= 35)
        student.grade = "C";
    else
        student.grade = "F";

    student.status =
        student.percentage >= 35 ? "Pass" : "Fail";

    db.collection("students")
        .add(student)
        .then(() => {
            alert("Student Saved Successfully");
            clearForm();
        })
        .catch((error) => {
            console.error(error);
            alert("Error Saving Student");
        });
}