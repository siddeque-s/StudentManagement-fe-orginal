import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import "./Style.css"

import { deleteData, editData, getdata, postData } from "../services/CommonApi";

const Home = () => {
  const [displayData, settrDisplayData] = useState([]);
  const [named, settrnamed] = useState("");
  const [idd, settridd] = useState("");
  const [couresed, settrcoursed] = useState("");
  const [markd, settrmarkd] = useState("");
  const [show, setShow] = useState(false);

  const [editFullData, settreditData] = useState({});

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  useEffect(() => {
    displayDetails();
  }, []);
  const displayDetails = async () => {
    let response = await getdata();
    console.log(response.data);
    settrDisplayData(response.data);
  };
  const addStudent = async () => {
    let obg = {
      name: named,
      roll: idd,
      course: couresed,
      Marks: markd,
    };
    let sendDataApi = await postData(obg);
    console.log(sendDataApi.data);
    displayDetails();
    settrnamed("");
    settridd("");
    settrcoursed("");
    settrmarkd("");
  };
  const DeleteDataStudent = async (id) => {
    let resposeDelData = await deleteData(id);
    console.log(resposeDelData);
    displayDetails();
  };

  const editDisplay = (data) => {
    console.log(data);
    handleShow();
    settreditData(data);
  };
  const updateserver = async () => {
    let obj = {
      name: editFullData.name,
      roll: editFullData.roll,
      course: editFullData.course,
      Marks: editFullData.Marks,
    };
    let sendUpdate = await editData(editFullData.id, obj);
    console.log(sendUpdate);

    displayDetails();
    handleClose();
  };

  return (
    <>
      <div className="megaparent">
        <div className="text-center">
<div className="addStudentPraent text-center">
    <h2 className="seeStudentHeading">ADD STUDENT</h2>
          <input className="form-control mt-3"
            value={named}
            onChange={(e) => settrnamed(e.target.value)}
            placeholder="Enter student name"
            type="text"
          />
          <input className="form-control mt-3"
            value={idd}
            onChange={(e) => settridd(e.target.value)}
            placeholder="Enter Roll Number"
            type="number"
          />
          <input className="form-control mt-3"
            value={couresed}
            onChange={(e) => settrcoursed(e.target.value)}
            placeholder="Enter Course"
            type="text"
          />
          <input className="form-control mt-3"
            value={markd}
            onChange={(e) => settrmarkd(e.target.value)}
            placeholder="Enter Marks"
            type="number"
          />

          <div className="assStudentBtn">
            <button onClick={addStudent}>ADD Student</button>
          </div>
        </div>
        </div>
        
        <div className="seeStudentParemt">
          <h2 className="seeStudentHeading">STUDENT DETAILS</h2>
          {displayData.map((eachData) => (
            <div className="eachStudentParent">
              <h3>Name : {eachData.name}</h3>
              <h3>Id: {eachData.roll}</h3>
              <h3>Course: {eachData.course}</h3>
              <h3>Marks: {eachData.Marks}</h3>
              <div>
                <button className="deletebtn" onClick={() => DeleteDataStudent(eachData.id)}>
                  Delete
                </button>
                <button className="edittebtn" onClick={() => editDisplay(eachData)}>Edit</button>
              </div>
            </div>
          ))}
        </div>

        <Modal show={show} onHide={handleClose} className="megaparentModal">
  <Modal.Header closeButton className="modalHeader">
    <Modal.Title className="modalTitle">EDIT STUDENT DETAILS</Modal.Title>
  </Modal.Header>

  <Modal.Body className="modalBody">
    <input
      value={editFullData.name}
      onChange={(e) =>
        settreditData({ ...editFullData, name: e.target.value })
      }
      className="modalInput mt-2"
      placeholder="Edit Name"
      type="text"
    />

    <input
      value={editFullData.roll}
      onChange={(e) =>
        settreditData({ ...editFullData, roll: e.target.value })
      }
      className="modalInput mt-2"
      placeholder="Edit ID"
      type="number"
    />

    <input
      value={editFullData.course}
      onChange={(e) =>
        settreditData({ ...editFullData, course: e.target.value })
      }
      className="modalInput mt-2"
      placeholder="Edit Course"
      type="text"
    />

    <input
      value={editFullData.Marks}
      onChange={(e) =>
        settreditData({ ...editFullData, Marks: e.target.value })
      }
      className="modalInput mt-2"
      placeholder="Edit Marks"
      type="number"
    />
  </Modal.Body>

  <Modal.Footer className="modalFooter">
    <Button variant="secondary" className="modalBtnClose" onClick={handleClose}>
      Close
    </Button>
    <Button variant="primary" className="modalBtnSave" onClick={updateserver}>
      Save Changes
    </Button>
  </Modal.Footer>
</Modal>

      </div>
    </>
  );
};

export default Home;
