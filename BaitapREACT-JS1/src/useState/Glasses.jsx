import React, { useState } from 'react';
import dataGlasses from '../Data/dataGlasses.json';

const Glasses = () => {
  // State quản lý kính đang chọn
  const [selectedGlass, setSelectedGlass] = useState(dataGlasses[0]);

  // Hàm xử lý khi chọn kính
  const handleSelectGlass = (glass) => {
    setSelectedGlass(glass);
  };

  // Đối tượng chứa toàn bộ CSS
  const styles = {
    wrapper: {
      backgroundImage: "url('./glassesImage/background.jpg')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      minHeight: '100vh',
      width: '100%'
    },
    header: {
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      padding: '20px 0',
      marginBottom: '50px'
    },
    modelCard: {
      position: 'relative',
      backgroundColor: '#fff',
      lineHeight: 0 // Loại bỏ khoảng cách thừa dưới ảnh
    },
    glassOverlay: {
      position: 'absolute',
      top: '25.5%', // Vị trí đeo kính
      left: '50%',
      transform: 'translateX(-50%)',
      width: '52%',
      opacity: '0.8',
      zIndex: 10,
      transition: 'all 0.5s'
    },
    infoBox: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '100%',
      backgroundColor: 'rgba(255, 165, 0, 0.5)', // Màu cam trong suốt
      padding: '10px',
      zIndex: 11,
      textAlign: 'left',
      minHeight: '100px'
    },
    glassName: {
      color: '#3b3bff',
      fontWeight: 'bold',
      fontSize: '18px',
      margin: '0 0 5px 0'
    },
    glassDesc: {
      color: '#fff',
      fontSize: '13px',
      margin: 0,
      lineHeight: '1.3'
    },
    selectionBox: {
      backgroundColor: '#fff',
      marginTop: '50px',
      padding: '30px',
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      borderRadius: '4px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
    },
    iconItem: (id) => ({
      width: '110px',
      margin: '10px',
      padding: '10px',
      border: selectedGlass.id === id ? '2px solid orange' : '1px solid #ddd',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      transition: 'all 0.2s'
    })
  };

  return (
    <div style={styles.wrapper}>
      {/* Header */}
      <div style={styles.header}>
        <h2 className="text-white text-center m-0">TRY GLASSES APP ONLINE</h2>
      </div>

      <div className="container">
        <div className=" flex justify-center items-center">
          {/* Người mẫu đeo kính */}
          <div className="col-4">
            <div style={styles.modelCard} className="shadow">
              <img className="img-fluid" src="./glassesImage/model.jpg" alt="model" />
              
              {/* Kính đeo lên mặt */}
              <img style={styles.glassOverlay} src={selectedGlass.url} alt="glass" />
              
              {/* Thông tin kính */}
              <div style={styles.infoBox}>
                <h5 style={styles.glassName}>{selectedGlass.name}</h5>
                <p style={styles.glassDesc}>{selectedGlass.desc}</p>
              </div>
            </div>
          </div>

          {/* Người mẫu gốc */}
          <div className="col-4">
            <div style={styles.modelCard} className="shadow">
              <img className="img-fluid" src="./glassesImage/model.jpg" alt="model-origin" />
            </div>
          </div>
        </div>

        {/* Danh sách chọn kính */}
        <div style={styles.selectionBox}>
          {dataGlasses.map((item) => (
            <div 
              key={item.id} 
              style={styles.iconItem(item.id)}
              onClick={() => handleSelectGlass(item)}
            >
              <img src={item.url} alt={item.name} className="img-fluid" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Glasses;