"use client";

import React, { useMemo, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { ProgressBar } from "primereact/progressbar";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { Calendar } from "primereact/calendar";
import { Card } from "primereact/card";

import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
/* If you installed primeflex, keep this import; otherwise remove it
import "primeflex/primeflex.css";
*/
import "./properities.css";

/* ===== your 16×16 search SVG ===== */
const SearchIcon16 = (props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
    <path d="M7.25 12.5C10.1495 12.5 12.5 10.1495 12.5 7.25C12.5 4.35051 10.1495 2 7.25 2C4.35051 2 2 4.35051 2 7.25C2 10.1495 4.35051 12.5 7.25 12.5Z"
          stroke="#666666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10.9609 10.9609L13.9985 13.9985"
          stroke="#666666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const HeaderIcon = () => (
  <svg width="20" height="20" viewBox="0 0 16 16" fill="none"
    xmlns="http://www.w3.org/2000/svg" style={{ marginright: 4 }}>
    <path d="M3 4.66406H13M4.66667 7.9974H11.3333M6.66667 11.3307H9.33333"
      stroke="#666666" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const columnHeader = (label) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
    <HeaderIcon />
    {label}
  </span>
);

/* ===== tiny stat card icons ===== */
const ActiveProjectsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M22 5.5V19C22 20.657 17.523 22 12 22C6.477 22 2 20.657 2 19V5.5" stroke="#C8800D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 14.5C22 16.157 17.523 17.5 12 17.5C6.477 17.5 2 16.157 2 14.5M22 10C22 11.657 17.523 13 12 13C6.477 13 2 11.657 2 10" stroke="#C8800D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 8C17.5228 8 22 6.65685 22 5C22 3.34315 17.5228 2 12 2C6.47715 2 2 3.34315 2 5C2 6.65685 6.47715 8 12 8Z" stroke="#C8800D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const AtRiskIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M22.5 12V3.25C22.5 2.78587 22.3156 2.34075 21.9874 2.01256C21.6592 1.68437 21.2141 1.5 20.75 1.5H3.25C2.78587 1.5 2.34075 1.68437 2.01256 2.01256C1.68437 2.34075 1.5 2.78587 1.5 3.25V20.75C1.5 21.2141 1.68437 21.6592 2.01256 21.9874C2.34075 22.3156 2.78587 22.5 3.25 22.5H12" stroke="#B449CF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16.6641 20.168C18.5971 20.168 20.1641 18.601 20.1641 16.668C20.1641 14.735 18.5971 13.168 16.6641 13.168C14.7311 13.168 13.1641 14.735 13.1641 16.668C13.1641 18.601 14.7311 20.168 16.6641 20.168Z" stroke="#B449CF" strokeWidth="2"/>
    <path d="M19.5807 18.9987L22.4974 21.332M6.16406 7.33203H17.8307M6.16406 11.9987H10.8307" stroke="#B449CF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* ===== Tiny stat card ===== */
const StatCard = ({ title, value, bg, chipBg, titleColor, valueColor, icon }) => (
  <div className="stat-card" style={{ background: bg }}>
    <div className="stat-left">
      <div className="stat-title" style={{ color: titleColor }}>{title}</div>
      <div className="stat-value" style={{ color: valueColor }}>{value}</div>
    </div>
    <div className="stat-icon" style={{ background: chipBg }}>{icon}</div>
  </div>
);

/* ===== Data & helpers ===== */
const rupees = (n) => `Rs ${new Intl.NumberFormat("en-IN").format(n)}`;

const BASE_ROWS = [
  { key: "1", stripe: "#36c15d", name: "Education Access Program", location: "Karnataka", budget: 850000, utilisation: 96, themes: ["Education","Technology"], partner: "Akshara foundation", start: "21-07-2024", end: "31-03-2025", status: "Excellent" },
  { key: "2", stripe: "#ff6b6b", name: "Clean Water Initiative", location: "Odisha", budget: 639000, utilisation: 45, themes: ["Rural development"], partner: "WaterAid India", start: "19-12-2023", end: "26-06-2025", status: "At risk" },
  { key: "3", stripe: "#3b82f6", name: "Women Entrepreneurship", location: "West Bengal", budget: 2500000, utilisation: 78, themes: ["Women empowerment"], partner: "SEWA Cooperative", start: "01-06-2024", end: "31-11-2025", status: "On track" },
  { key: "4", stripe: "#f59e0b", name: "Community Development", location: "Uttar Pradesh", budget: 1000000, utilisation: 19, themes: ["Women empowerment"], partner: "PWC Foundation", start: "10-04-2024", end: "22-12-2025", status: "On hold" },
  { key: "5", stripe: "#22c55e", name: "Digital Literacy Program", location: "Kerala", budget: 3800000, utilisation: 98, themes: ["Education","Technology"], partner: "TATA Trust", start: "21-07-2024", end: "31-03-2025", status: "Excellent" },
  { key: "6", stripe: "#3b82f6", name: "Sustainable Agriculture", location: "Maharastra", budget: 639000, utilisation: 83, themes: ["Rural development"], partner: "RAHI Foundation", start: "17-10-2024", end: "29-11-2025", status: "On track" },
];

const STATUS_OPTIONS = [
  { label: "Excellent", value: "Excellent" },
  { label: "At risk",   value: "At risk" },
  { label: "On track",  value: "On track" },
  { label: "On hold",   value: "On hold" },
];

const STATUS_BG = {
  Excellent: "#BDEBC5",
  "At risk": "#EBD4BD",
  "On track": "#BDDCEB",
  "On hold": "#FFEBAA",
};
const STATUS_FG = {
  Excellent: "#216c3a",
  "At risk": "#8a4d2a",
  "On track": "#2c6b8c",
  "On hold": "#946200",
};

const fmt = (d) =>
  d instanceof Date
    ? `${String(d.getDate()).padStart(2, "0")}-${String(d.getMonth() + 1).padStart(2, "0")}-${d.getFullYear()}`
    : d;

/* ===== Page ===== */
export default function Page() {
  const [rows, setRows] = useState(
    BASE_ROWS.map((r) => ({ ...r, themesStr: r.themes.join(" ") }))
  );
  const [globalFilter, setGlobalFilter] = useState("");
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);

  const [newProj, setNewProj] = useState({
    name: "",
    partner: "",
    budget: "",
    dates: null,
    status: "On track",
  });

  const filtered = useMemo(() => {
    const q = globalFilter.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.partner.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.themesStr.toLowerCase().includes(q)
    );
  }, [rows, globalFilter]);

  const updateStatus = (rowKey, val) =>
    setRows((old) => old.map((r) => (r.key === rowKey ? { ...r, status: val } : r)));

  /* ===== Templates ===== */
 const programTemplate = (row) => (
  <div className="cell-program">
    <span className="stripe" style={{ background: row.stripe }} />
    <div>
      <div className="program-title">{row.name}</div>
      <div className="muted" style={{ fontSize: 13 }}>{row.location}</div>
    </div>
  </div>
);





  const budgetTemplate = (row) => <span>{rupees(row.budget)}</span>;

  const utilisationTemplate = (row) => (
    <div className="util-wrap">
      <ProgressBar value={row.utilisation} showValue={false} />
      <span className="muted" style={{ fontSize: 12 }}>{row.utilisation}%</span>
    </div>
  );

  const themesTemplate = (row) => (
    <div style={{ lineHeight: 1.4 }}>
      {row.themes.map((t) => (
        <div key={t} style={{ marginBottom: 2 }}>
          {t}
        </div>
      ))}
    </div>
  );

  const statusValue = (value) => (
    <span
      className="status-pill"
      style={{ background: STATUS_BG[value], color: STATUS_FG[value] }}
    >
      {value}
      <i className="pi pi-angle-down" style={{ fontSize: 10 }} />
    </span>
  );

  const statusOptionTemplate = (opt) => (
    <div className="status-option" style={{ color: STATUS_FG[opt.value] }}>
      <span
        className="status-dot"
        style={{ background: STATUS_BG[opt.value], borderColor: STATUS_FG[opt.value] }}
      />
      {opt.label}
    </div>
  );

  const statusTemplate = (row) => (
    <div className="status-cell">
      <Dropdown
        value={row.status}
        options={STATUS_OPTIONS}
        onChange={(e) => updateStatus(row.key, e.value)}
        valueTemplate={() => statusValue(row.status)}
        itemTemplate={statusOptionTemplate}
        className="status-dd"
        panelClassName="status-dd-panel"
      />
      <Button label="View Dashboard" size="small" text className="view-btn" onClick={() => { /* navigate */ }} />
    </div>
  );

  const sortOptions = [
    { label: "Program name", value: "name" },
    { label: "Budget", value: "budget" },
    { label: "Budget utilisation", value: "utilisation" },
    { label: "Partner", value: "partner" },
    { label: "Status", value: "status" },
    { label: "Start date", value: "start" },
    { label: "End date", value: "end" },
  ];

  const addProject = () => {
    const [s, e] = newProj.dates || [];
    const row = {
      key: String(Date.now()),
      stripe: "#3b82f6",
      name: newProj.name || "Untitled",
      location: "—",
      budget: Number(newProj.budget || 0),
      utilisation: 0,
      themes: ["—"],
      themesStr: "—",
      partner: newProj.partner || "—",
      start: s ? fmt(s) : "—",
      end: e ? fmt(e) : "—",
      status: newProj.status,
    };
    setRows((r) => [row, ...r]);
    setCreateOpen(false);
    setNewProj({ name: "", partner: "", budget: "", dates: null, status: "On track" });
  };

  return (
    <div style={{ background: "#F3EFE7", minHeight: "100vh", padding: "16px" }}>
      {/* Top bar */}
      <div className="topbar">
  <div className="tabs-row">
    <span className="tab-item active">Summary</span>
    <span className="tab-item">Configuration</span>
    <span className="tab-item">KPI's</span>
    <span className="tab-item">Thematic areas</span>
    <span className="tab-item">Partner</span>
    <span className="tab-item">AI-R</span>
  </div>
  


        





        <Button
          label="Create project"
          icon="pi pi-plus"
          className="create-btn"
          onClick={() => setCreateOpen(true)}
        />
      </div>

      {/* Cards + controls */}
      <div className="cards-row" style={{ marginTop: 15 }}>
        <div className="stats-panel">
          <div className="stats-grid">
            <StatCard
              title="Active projects"
              value={24}
              bg="#FEF3DC"
              chipBg="#F8E6C7"
              titleColor="#6B5E4A"
              valueColor="#1F2937"
              icon={<ActiveProjectsIcon />}
            />
            <StatCard
              title="At risk"
              value={3}
              bg="#EEE6FF"
              chipBg="#E5DAFF"
              titleColor="#5B4DA6"
              valueColor="#1F2937"
              icon={<AtRiskIcon />}
            />
          </div>
        </div>

        <div className="inline-controls" style={{ justifyContent: "flex-end", width: "100%" }}>
          {/* SEARCH with two icons (Prime icon + your 16px SVG) */}
          <span className="search-input">
            <span className="search-icons">
             
              <SearchIcon16  className="search-svg-16" />
            </span>
            <InputText
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Search..."
              className="p-inputtext-sm"
            />
          </span>

          {/* <Dropdown
            options={sortOptions}
            placeholder="Sort by"
            value={sortField}
            onChange={(e) => {
              setSortField(e.value);
              setSortOrder(1);
            }}
            className="sort-btn"
          /> */}
          
        </div>
      </div>  

      {/* Table */}
      <Card className="programs-table" style={{ border: "none", background: "transparent" }}>
       <DataTable
  value={filtered}
  dataKey="key"
  paginator={false}
  responsiveLayout="scroll" 
  sortField={sortField || undefined}
  sortOrder={sortOrder || undefined}
  resizableColumns
  columnResizeMode="expand"
>

        
          <Column
             header={columnHeader("Program name")} body={programTemplate}
        
            sortable
            sortField="name"
            style={{ minWidth: "320px",textAlign: "left" }}
            alignHeader="left"   
          />
          <Column header={columnHeader("Budget")} body={budgetTemplate}  sortable sortField="budget" style={{ width: 200,textAlign: "left" }} alignHeader="left" />
          <Column header={columnHeader("Budget utilisation")} body={utilisationTemplate} sortable sortField="utilisation" style={{ width: 200,textAlign: "left" }} alignHeader="left" />

          <Column header={columnHeader("Thematic areas")} body={themesTemplate} style={{ width: 200,textAlign: "left"  }} alignHeader="left"  />
          <Column header={columnHeader("Partner name")} field="partner" sortable style={{ width: 200 ,textAlign: "left" }}  alignHeader="left"   />
          <Column header={columnHeader("Start date")} field="start" sortable style={{ width: 200,textAlign: "left" }}  alignHeader="left"  />
          <Column header={columnHeader("End date")} field="end" sortable style={{ width: 200,textAlign: "left" }} alignHeader="left"  />
         <Column header={columnHeader("Status")} body={statusTemplate}
    style={{ width: 200 }}
    alignHeader="left"          // status controls right-aligned
  />
              
        </DataTable>
      </Card>

      {/* Create Project Dialog */}
      <Dialog
        header="Create project"
        visible={createOpen}
        style={{ width: "520px" }}
        onHide={() => setCreateOpen(false)}
        footer={
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <Button label="Cancel" text onClick={() => setCreateOpen(false)} />
            <Button label="Create project" onClick={addProject} />
          </div>
        }
      >
        <div className="p-fluid" style={{ display: "grid", gap: 12 }}>
          <div>
            <label className="p-d-block p-mb-1">Project name</label>
            <InputText
              value={newProj.name}
              onChange={(e) => setNewProj((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g., Clean Water Initiative"
            />
          </div>

          <div>
            <label>Partner name</label>
            <InputText
              value={newProj.partner}
              onChange={(e) => setNewProj((p) => ({ ...p, partner: e.target.value }))}
              placeholder="e.g., WaterAid India"
            />
          </div>

          <div>
            <label>Budget (₹)</label>
            <InputText
              keyfilter="int"
              value={newProj.budget}
              onChange={(e) => setNewProj((p) => ({ ...p, budget: e.target.value }))}
              placeholder="e.g., 500000"
            />
          </div>

          <div>
            <label>Start / End date</label>
            <Calendar
              value={newProj.dates}
              onChange={(e) => setNewProj((p) => ({ ...p, dates: e.value }))}
              selectionMode="range"
              readOnlyInput
              placeholder="Pick a date range"
              style={{ width: "100%" }}
            />
          </div>

          <div>
            <label>Status</label>
            <Dropdown
              value={newProj.status}
              options={STATUS_OPTIONS}
              onChange={(e) => setNewProj((p) => ({ ...p, status: e.value }))}
              placeholder="Select"
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
}
