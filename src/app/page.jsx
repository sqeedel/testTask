  'use client'

  import styles from "./page.module.css";
  import { useState } from "react";
  import data from "./api/data.json";
  import { Button, Table } from "@chakra-ui/react";
  import { Provider } from "@/components/ui/provider";
  import dynamic from "next/dynamic";
  import MapComponent from "@/components/mapComponent";
  import React from "react";



  export default function Home() {
    
  const [currentPage, setCurrentPage] = useState(1);
  const [filterStatus, setFilterStatus] = useState("all");
  const [mapId, setMapId] = useState(null);
    const items = data
    const multipleItems = Array(10).fill(items).flat();
  const itemsPerPage = 9;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = multipleItems.slice(startIndex, endIndex);
  const totalPages = Math.ceil(multipleItems.length / itemsPerPage);

    return (
      <Provider>
      <div className={styles.page}>
        <main className={styles.main}>
        <div style={{display:"flex",
          gap:'10px'
        }}>
    <label>
      <input
        type="radio"
        name="status"
        value="all"
        checked={filterStatus === "all"}
        onChange={(e) => setFilterStatus(e.target.value)}
      />
      Все заявки
    </label>

    <label>
      <input
        type="radio"
        name="status"
        value="В работе"
        checked={filterStatus === "В работе"}
        onChange={(e) => setFilterStatus(e.target.value)}
      />
      В работе
    </label>

    <label>
      <input
        type="radio"
        name="status"
        value="Решено"
        checked={filterStatus === "Решено"}
        onChange={(e) => setFilterStatus(e.target.value)}
      />
      Решено
    </label>
    <label>
      <input
        type="radio"
        name="status"
        value="Отклонено"
        checked={filterStatus === "Отклонено"}
        onChange={(e) => setFilterStatus(e.target.value)}
      />
      Отклонено
    </label>
  </div>
        

      <Table.Root size="sm" striped>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>ID</Table.ColumnHeader>
            <Table.ColumnHeader>Категория</Table.ColumnHeader>
            <Table.ColumnHeader>Адрес</Table.ColumnHeader>
            <Table.ColumnHeader>Статус</Table.ColumnHeader>
            <Table.ColumnHeader>Дата регистрации</Table.ColumnHeader>
            {/* <Table.ColumnHeader>Описание</Table.ColumnHeader>
            <Table.ColumnHeader>Долгота</Table.ColumnHeader>
            <Table.ColumnHeader>Широта</Table.ColumnHeader> */}
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {currentItems
        .filter(item => filterStatus === 'all' || item.status === filterStatus)
        .map((item,index) => (
          <React.Fragment key={index}>
            <Table.Row onClick={() => 
              setMapId(mapId === index ? null : index)
            }>
              <Table.Cell>{item.id}</Table.Cell>
              <Table.Cell>{item.category}</Table.Cell>
              <Table.Cell>{item.address}</Table.Cell>
              <Table.Cell>{item.status}</Table.Cell>
              <Table.Cell>{item.created_at}</Table.Cell>
              <Table.Cell>{item.description}</Table.Cell>
            </Table.Row>

            {mapId === index && (
              <Table.Row>
                <Table.Cell colSpan={6}>
                  <div style={{ padding: "10px 0", color: "#666" }}>
                    <b>Подробная информация:</b><br />
                    Адрес: {item.address}<br />
                    Категория: {item.category}<br />
                    Координаты: {item.latitude}, {item.longitude}<br />
                    Описание: {item.description}
                  </div>
                </Table.Cell>
              </Table.Row>
            )}
          </React.Fragment>
        ))}
          
          
        </Table.Body>
      </Table.Root>
      <div style={{
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        width:"100vw",
        gap:"10px",
      }}>
  <Button onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))} disabled={currentPage === 1}>Previous</Button>
  <span> Page {currentPage} of {totalPages} </span>
  <Button onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages}>Next</Button>
      </div>
      <div style={{marginTop:'100px', height:'200px', width:'100%'}}>
      {mapId !== null && (
  <MapComponent data={data[mapId] ? [data[mapId]] : []} />
)}  
      </div>
        </main>
      </div>
      </Provider>
    );
  }
