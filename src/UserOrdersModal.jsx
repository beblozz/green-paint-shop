import React, { useState } from 'react';

function UserOrdersModal({ isOpen, onClose, orders }) {
  const [viewMode, setViewMode] = useState('current');
  
  if (!isOpen) return null;

  const currentOrders = orders.filter(o => o.status !== 'Получен' && o.status !== 'Отменён');
  const archiveOrders = orders.filter(o => o.status === 'Получен' || o.status === 'Отменён');
  const displayedOrders = viewMode === 'current' ? currentOrders : archiveOrders;

  return (
    <div className="modal-overlay orders-modal-overlay">
      <div className="modal-content orders-modal-content">
        
        <div className="orders-modal-header">
          <h2>Мои Заказы</h2>
          <button onClick={onClose} className="orders-modal-close">✕</button>
        </div>
        <div className="orders-modal-tabs">
          <button onClick={() => setViewMode('current')} className={`orders-modal-tab ${viewMode === 'current' ? 'active' : ''}`}>
            Текущие ({currentOrders.length})
          </button>
          <button onClick={() => setViewMode('archive')} className={`orders-modal-tab ${viewMode === 'archive' ? 'active' : ''}`}>
            Архив ({archiveOrders.length})
          </button>
        </div>

        {displayedOrders.length === 0 ? (
          <p className="orders-modal-empty">Заказов в данной категории не найдено.</p>
        ) : (
          displayedOrders.map(order => (
            <div key={order.id} className="orders-modal-card">
              <div className="orders-modal-card-head">
                <span>Накладная №{order.id} от {order.date}</span>
                <span className={`orders-modal-status ${order.status === 'Получен' ? 'received' : ''}`}>{order.status}</span>
              </div>
              <div className="orders-modal-items">
                {order.items?.map(item => (
                  <div key={item.id} className="orders-modal-item">
                    <span>{item.name} x {item.count} шт.</span>
                    <span>{item.price * item.count} ₽</span>
                  </div>
                ))}
              </div>
              <hr className="orders-modal-divider" />
              <div className="orders-modal-total">
                Итого: {order.total} ₽
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}