function Student(props) {
  return (
    <div style={{border: "1px solid black", padding: "10px", margin: "10px"}}>
      <h2>Student Information</h2>
      <p>Name: {props.name}</p>
      <p>Roll Number: {props.roll}</p>
      <p>Course: {props.course}</p>
    </div>
  );
}

export default Student;