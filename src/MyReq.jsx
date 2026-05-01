import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function MyReq() {
  const [myorders, setMyorders] = useState([]);

  const navigateTo = useNavigate();

  const columns = [
    // view class day 47 if any doubts...

    {
      field: "reqNo",
      headerName: "Order No",
      width: 130,
      renderCell: (params) => (
        <span
          style={{
            cursor: "pointer",
            color: "#1976d2",
            textDecoration: "underline",
          }}
          onClick={()=>{
            navigateTo("/view-orders",{state:params.row})
          }}
        >
          {params.value}
        </span>
      ),
    },
    { field: "vesselName", headerName: "Vessel", width: 160 },
    { field: "department", headerName: "Department", width: 130 },
    { field: "country", headerName: "Country", width: 130 },
    { field: "ports", headerName: "Port", width: 160 },
    { field: "priorities", headerName: "Priority", width: 130 },
    { field: "buyerRemarks", headerName: "Remarks", width: 200 },
  ];

  function getMyOrders() {
    axios
      .get("http://localhost:9000/get-my-orders")
      .then((res) => {
        setMyorders(res.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    getMyOrders();
  }, []);

  return (
    <Box sx={{ height: "80vh", width: "100%" }}>
      <DataGrid
        rows={myorders.map((ele, i) => ({
          ...ele,
          id: i + 1,
        }))}
        columns={columns}
        pageSizeOptions={[5, 10, 15]}
        initialState={{
          pagination: {
            paginationModel: { pageSize: 5 },
          },
        }}
        checkboxSelection
        disableRowSelectionOnClick
      />
    </Box>
  );
}
