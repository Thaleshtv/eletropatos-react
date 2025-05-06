import { useState } from 'react'
import { City, Zone } from '@/types/servicesType'
import Autocomplete from '@mui/material/Autocomplete'
import TextField from '@mui/material/TextField'
import Switch from '@mui/material/Switch'
import Select, { SelectChangeEvent } from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'

interface ModalProps {
  city: City
  onClose: () => void
  onChangeEmergency: (isEmergency: boolean) => void
  onChangeTimeEmergency: (time: string, type: 'start' | 'end') => void
  onCreateZone: (city: string, zone: string, active: boolean) => void
  onToggleZoneStatus: (city: string, zone: string, active: boolean) => void
}

const CityModal = ({
  city,
  onClose,
  onChangeEmergency,
  onChangeTimeEmergency,
  onCreateZone,
  onToggleZoneStatus
}: ModalProps) => {
  const [isEmergency, setIsEmergency] = useState(city.is_emergency)
  const [startTime, setStartTime] = useState(city.emergencyStartTime)
  const [endTime, setEndTime] = useState(city.emergencyEndTime)
  const [searchZone, setSearchZone] = useState('')
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null)
  const [newZoneName, setNewZoneName] = useState('')
  const [newZoneStatus, setNewZoneStatus] = useState<'active' | 'inactive'>(
    'active'
  )

  const handleChangeEmergency = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const isChecked = event.target.checked
    setIsEmergency(isChecked)
    onChangeEmergency(isChecked)
  }

  const handleChangeTimeEmergency = (
    event: React.ChangeEvent<HTMLInputElement>,
    type: 'start' | 'end'
  ) => {
    const value = event.target.value
    if (type === 'start') {
      setStartTime(value)
    } else {
      setEndTime(value)
    }
    onChangeTimeEmergency(value, type)
  }

  const handleToggleZoneStatus = (zone: Zone, newStatus: boolean) => {
    onToggleZoneStatus(city.city, zone.name, newStatus)
    if (zone === selectedZone) {
      setSelectedZone(null)
      setSearchZone('')
    }
  }

  const handleCreateZone = () => {
    if (newZoneName.trim()) {
      onCreateZone(city.city, newZoneName.trim(), newZoneStatus === 'active')
      setNewZoneName('')
      setNewZoneStatus('active')
    }
  }

  const filteredZones = city.zones?.filter((z) =>
    z.name.toLowerCase().includes(searchZone.toLowerCase())
  )

  const inactiveZones = city.zones?.filter((z) => !z.active)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl p-6 space-y-6">
        {/* Header */}
        <div className="border-b pb-4">
          <h3 className="text-xl font-semibold text-gray-900">
            Editar Cidade: {city.city}
          </h3>
        </div>

        {/* Corpo do Modal - Layout Grid Responsivo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-h-[70vh] overflow-y-auto pr-4">
          {/* Coluna da Esquerda - Configurações de Emergência */}
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="text-sm font-semibold text-gray-900 uppercase mb-4">
                Configurações de Emergência
              </h4>

              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-700">
                  Modo Emergencial
                </span>
                <Switch
                  checked={isEmergency}
                  onChange={(e) => handleChangeEmergency(e)}
                  color="warning"
                />
              </div>

              {isEmergency && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Início
                      </label>
                      <input
                        type="time"
                        value={startTime}
                        onChange={(e) => handleChangeTimeEmergency(e, 'start')}
                        className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Fim
                      </label>
                      <input
                        type="time"
                        value={endTime}
                        onChange={(e) => handleChangeTimeEmergency(e, 'end')}
                        className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Horário no qual serão ACEITOS os serviços emergenciais.
                  </p>
                </div>
              )}
            </div>
          </div>
          {/* Coluna da Direita - Gerenciamento de Zonas */}
          {city.city === 'SAO PAULO' ||
            (city.city === 'SÃO PAULO' && (
              <div className="space-y-6">
                {/* Seção: Gerenciar Zonas Existentes */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-900 uppercase mb-4">
                    Gerenciar Zonas
                  </h4>

                  <Autocomplete
                    options={filteredZones || []}
                    getOptionLabel={(option) => option.name}
                    value={selectedZone}
                    onChange={(_, newValue) => {
                      setSelectedZone(newValue)
                      setSearchZone(newValue ? newValue.name : '')
                    }}
                    inputValue={searchZone}
                    onInputChange={(_, newInputValue) =>
                      setSearchZone(newInputValue)
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Pesquisar Zona"
                        variant="outlined"
                        fullWidth
                        size="small"
                      />
                    )}
                  />

                  {selectedZone && (
                    <button
                      onClick={() =>
                        handleToggleZoneStatus(
                          selectedZone,
                          !selectedZone.active
                        )
                      }
                      className="w-full mt-4 py-2 px-4 bg-gray-900 text-white rounded-md hover:bg-gray-700 transition-colors cursor-pointer"
                    >
                      {selectedZone.active ? 'Desativar' : 'Reativar'} Zona
                      Selecionada
                    </button>
                  )}
                </div>

                {/* Seção: Adicionar Nova Zona */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-900 uppercase mb-4">
                    Adicionar Nova Zona
                  </h4>

                  <div className="flex gap-4 mb-4">
                    <TextField
                      fullWidth
                      variant="outlined"
                      label="Nome da Zona"
                      value={newZoneName}
                      onChange={(e) => setNewZoneName(e.target.value)}
                      size="small"
                    />
                    <Select
                      value={newZoneStatus}
                      onChange={(e: SelectChangeEvent) =>
                        setNewZoneStatus(
                          e.target.value as 'active' | 'inactive'
                        )
                      }
                      className="min-w-[120px]"
                      size="small"
                    >
                      <MenuItem value="active">Ativo</MenuItem>
                      <MenuItem value="inactive">Inativo</MenuItem>
                    </Select>
                  </div>

                  <button
                    onClick={handleCreateZone}
                    className="w-full py-2 px-4 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors cursor-pointer"
                  >
                    Criar Nova Zona
                  </button>
                </div>

                {/* Seção: Zonas Inativas */}
                {inactiveZones?.length > 0 && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-sm font-semibold text-gray-900 uppercase mb-4">
                      Zonas Desativadas
                    </h4>
                    <div className="space-y-2">
                      {inactiveZones.map((z, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between p-2 bg-white rounded-md"
                        >
                          <span className="text-sm text-gray-600">
                            {z.name}
                          </span>
                          <button
                            onClick={() => handleToggleZoneStatus(z, true)}
                            className="text-blue-600 hover:text-blue-800 text-sm cursor-pointer"
                          >
                            Reativar
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-700 transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  )
}

export default CityModal
