import {Grid, GridColumn } from "@progress/kendo-react-grid";
import React, { useState } from "react";

const CompaniesGrid = () => {
  const [data, setData] = useState([
    { id: 1, name: "Google", location: "USA", industry: "Tech" },
    { id: 2, name: "TCS", location: "India", industry: "IT" },
    { id: 3, name: "Infosys", location: "India", industry: "IT" },
  ]);

  return (
    <Grid data={data} style={{ height: "500px" }} filterable={true} sortable={true}>
      <GridColumn field="name" title="Company Name" />
      <GridColumn field="location" title="Location" />
      <GridColumn field="industry" title="Industry" />
    </Grid>
  );
};

export default CompaniesGrid;