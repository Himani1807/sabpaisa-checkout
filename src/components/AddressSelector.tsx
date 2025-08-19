import React, { useState, useEffect } from 'react';
import { MapPin, Edit3, Plus, Check, Mail, Trash2 } from 'lucide-react';
import { AddressForm } from './AddressForm';
import { InfoLabel } from './InfoLabel';
import { Modal } from './Modal';

interface Address {
  id: string;
  label: string;
  address: string;
  isSelected: boolean;
}

interface AddressSelectorProps {
  addresses: Address[];
  customerEmail: string;
  onAddressSelect: (addressId: string) => void;
  onAddressUpdate: (addressId: string, updatedAddress: Omit<Address, 'id' | 'isSelected'>) => void;
  onAddressAdd: (newAddress: Omit<Address, 'id' | 'isSelected'>) => void;
  onAddressDelete: (addressId: string) => void;
  onModalStateChange?: (isOpen: boolean) => void;
}

export const AddressSelector: React.FC<AddressSelectorProps> = ({
  addresses,
  customerEmail,
  onAddressSelect,
  onAddressUpdate,
  onAddressAdd,
  onAddressDelete,
  onModalStateChange
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const selectedAddress = addresses.find(addr => addr.isSelected);
  const editingAddress = editingId ? addresses.find(addr => addr.id === editingId) : null;

  // Notify parent component about modal state changes
  useEffect(() => {
    if (onModalStateChange) {
      const isModalOpen = editingId !== null || showAddForm || deleteConfirmId !== null;
      onModalStateChange(isModalOpen);
    }
  }, [editingId, showAddForm, deleteConfirmId, onModalStateChange]);

  const handleEditSave = (addressId: string, updatedAddress: Omit<Address, 'id' | 'isSelected'>) => {
    onAddressUpdate(addressId, updatedAddress);
    setEditingId(null);
  };

  const handleAddSave = (newAddress: Omit<Address, 'id' | 'isSelected'>) => {
    onAddressAdd(newAddress);
    setShowAddForm(false);
  };

  const handleDeleteConfirm = () => {
    if (deleteConfirmId) {
      onAddressDelete(deleteConfirmId);
      setDeleteConfirmId(null);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      {/* Customer Email */}
      <div className="mb-4">
        <InfoLabel icon={<Mail className="w-4 h-4" />}>
          {customerEmail}
        </InfoLabel>
      </div>
      
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-orange-600" />
          Delivery Address
        </h3>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (selectedAddress) {
                setEditingId(selectedAddress.id);
              }
            }}
            className="p-2 text-orange-600 hover:text-orange-700 hover:bg-orange-50 rounded-lg transition-colors"
            title="Edit Address"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowAddForm(true);
            }}
            className="p-2 text-orange-600 hover:text-orange-700 hover:bg-orange-50 rounded-lg transition-colors"
            title="Add New Address"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {addresses.map((address) => (
          <div
            key={address.id}
            onClick={() => onAddressSelect(address.id)}
            className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
              address.isSelected
                ? 'border-orange-500 bg-orange-50 shadow-sm ring-1 ring-orange-500/20'
                : 'border-gray-200 hover:border-orange-300 hover:bg-gray-50'
            }`}
            role="radio"
            tabIndex={0}
            aria-checked={address.isSelected}
            aria-label={`Select delivery address: ${address.label}, ${address.address}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onAddressSelect(address.id);
              }
            }}
          >
            <div className="flex items-center justify-between group">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-gray-800">{address.label}</span>
                  {address.isSelected && (
                    <Check className="w-4 h-4 text-orange-600" />
                  )}
                </div>
                <p className="text-sm text-gray-600">{address.address}</p>
              </div>
              {addresses.length > 1 && (
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 ml-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteConfirmId(address.id);
                    }}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete Address"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Edit Address Modal */}
      <Modal
        isOpen={editingId !== null}
        onClose={() => setEditingId(null)}
        title="Edit Address"
      >
        {editingAddress && (
          <AddressForm
            address={editingAddress}
            onSave={(updatedAddress) => handleEditSave(editingAddress.id, updatedAddress)}
            onCancel={() => setEditingId(null)}
            isEditing={true}
          />
        )}
      </Modal>

      {/* Add Address Modal */}
      <Modal
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        title="Add New Address"
      >
        <AddressForm
          onSave={handleAddSave}
          onCancel={() => setShowAddForm(false)}
          isEditing={false}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteConfirmId !== null}
        onClose={() => setDeleteConfirmId(null)}
        title="Delete Address"
      >
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <Trash2 className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Delete Address</h3>
              <p className="text-sm text-gray-600">This action cannot be undone.</p>
            </div>
          </div>
          
          {deleteConfirmId && (
            <div className="bg-gray-50 rounded-lg p-3 mb-6">
              <div className="text-sm">
                <div className="font-medium text-gray-800 mb-1">
                  {addresses.find(addr => addr.id === deleteConfirmId)?.label}
                </div>
                <div className="text-gray-600">
                  {addresses.find(addr => addr.id === deleteConfirmId)?.address}
                </div>
              </div>
            </div>
          )}
          
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => setDeleteConfirmId(null)}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteConfirm}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Delete Address
            </button>
          </div>
        </div>
      </Modal>

    </div>
  );
};