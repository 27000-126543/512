import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sun, Zap, Activity, Gauge, TrendingUp, TrendingDown, MapPin } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { StatCard, ProvinceSelector, ChinaMap, PlantDrawer, type ProvinceEfficiency } from '@/components/common'
import { usePlantStore } from '@/store/usePlantStore'
import { useAuthStore } from '@/store/useAuthStore'
import { useAlertStore } from '@/store/useAlertStore'
import { useRealtimeData } from '@/hooks/useRealtimeData'
import { cn } from '@/lib/utils'

export default function Dashboard() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const getRoleLabel = useAuthStore((s) => s.getRoleLabel)

  const {
    selectedProvince,
    summary,
    topRanking,
    bottomRanking,
    provinceData,
    plants,
    selectedPlant,
    setSelectedProvince,
    setSelectedPlant,
    updateRealtimeData,
    loadAll,
  } = usePlantStore()

  const { alerts, fetchAlerts, getPendingCount } = useAlertStore()

  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    loadAll()
    fetchAlerts()
  }, [loadAll, fetchAlerts])

  useRealtimeData({
    interval: 5000,
    onUpdate: updateRealtimeData,
  })

  const mapData: ProvinceEfficiency[] = provinceData.map((p) => ({
    code: p.code,
    name: p.name,
    efficiency: p.averagePR,
    plantCount: p.plantCount,
  }))

  const handleProvinceChange = (code: string, name: string) => {
    setSelectedProvince(name)
  }

  const handleMapProvinceClick = (code: string) => {
    const province = provinceData.find((p) => p.code === code)
    if (province) {
      setSelectedProvince(province.name)
    }
  }

  const handlePlantClick = (plant: typeof plants[0]) => {
    setSelectedPlant(plant)
    setDrawerOpen(true)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <Layout
      user={user ? {
        name: user.name,
        role: getRoleLabel(),
        avatar: user.avatar,
      } : undefined}
      onLogout={handleLogout}
      notificationCount={getPendingCount()}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">运营看板</h1>
            <p className="mt-1 text-sm text-slate-500">实时监控全国光伏电站运行状态</p>
          </div>
          <div className="w-full sm:w-64">
            <ProvinceSelector
              value={provinceData.find(p => p.name === selectedProvince)?.code || 'all'}
              onChange={handleProvinceChange}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="总装机容量"
            value={summary.totalCapacity.toFixed(1)}
            unit="MW"
            icon={Zap}
            gradient="teal"
            trend={3.2}
          />
          <StatCard
            title="今日发电量"
            value={summary.todayGeneration.toFixed(1)}
            unit="MWh"
            icon={Sun}
            gradient="amber"
            trend={5.8}
          />
          <StatCard
            title="当前发电功率"
            value={summary.currentPower.toFixed(1)}
            unit="MW"
            icon={Activity}
            gradient="blue"
            trend={-1.5}
          />
          <StatCard
            title="平均性能比"
            value={(summary.averagePR * 100).toFixed(1)}
            unit="%"
            icon={Gauge}
            gradient="purple"
            trend={2.1}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
          <div className="lg:col-span-7">
            <div className="rounded-xl bg-white p-5 shadow-sm border border-slate-100">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900">全国电站热力分布</h2>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    正常 {summary.normalCount}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    告警 {summary.warningCount}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-red-500" />
                    故障 {summary.faultCount}
                  </span>
                </div>
              </div>
              <ChinaMap
                data={mapData}
                onProvinceClick={handleMapProvinceClick}
              />
            </div>

            {selectedProvince !== '全国' && (
              <div className="mt-6 rounded-xl bg-white p-5 shadow-sm border border-slate-100">
                <h2 className="mb-4 text-base font-semibold text-slate-900">{selectedProvince} - 电站列表</h2>
                <div className="space-y-3">
                  {plants.map((plant) => (
                    <div
                      key={plant.id}
                      onClick={() => handlePlantClick(plant)}
                      className="group flex items-center justify-between rounded-lg border border-slate-200 p-4 cursor-pointer hover:border-teal-300 hover:bg-teal-50/50 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          'h-10 w-10 rounded-lg flex items-center justify-center',
                          plant.status === 'normal' ? 'bg-emerald-100' :
                          plant.status === 'warning' ? 'bg-amber-100' : 'bg-red-100'
                        )}>
                          <MapPin className={cn(
                            'h-5 w-5',
                            plant.status === 'normal' ? 'text-emerald-600' :
                            plant.status === 'warning' ? 'text-amber-600' : 'text-red-600'
                          )} />
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">{plant.name}</div>
                          <div className="text-xs text-slate-500">
                            装机容量 {plant.capacity}MW · 性能比 {(plant.pr * 100).toFixed(1)}%
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="text-right">
                          <div className="font-semibold text-slate-900">{plant.currentPower.toFixed(2)} MW</div>
                          <div className="text-xs text-slate-500">当前功率</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-slate-900">{plant.todayGeneration.toFixed(1)} MWh</div>
                          <div className="text-xs text-slate-500">今日发电</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="rounded-xl bg-white p-5 shadow-sm border border-slate-100">
              <div className="mb-4 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-teal-600" />
                <h2 className="text-base font-semibold text-slate-900">性能比 Top 5</h2>
              </div>
              <div className="space-y-2">
                {topRanking.map((item, index) => (
                  <div
                    key={item.plantId}
                    className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                    onClick={() => {
                      const plant = plants.find(p => p.id === item.plantId)
                      if (plant) handlePlantClick(plant)
                    }}
                  >
                    <span className={cn(
                      'h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold',
                      index === 0 ? 'bg-amber-100 text-amber-700' :
                      index === 1 ? 'bg-slate-200 text-slate-600' :
                      index === 2 ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-500'
                    )}>
                      {item.rank}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-slate-900 truncate">{item.plantName}</div>
                      <div className="text-xs text-slate-500">{item.province}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-teal-600">{(item.value * 100).toFixed(1)}%</div>
                      <div className={cn(
                        'text-xs flex items-center justify-end gap-0.5',
                        item.trend >= 0 ? 'text-emerald-600' : 'text-red-500'
                      )}>
                        {item.trend >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        {Math.abs(item.trend * 100).toFixed(2)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm border border-slate-100">
              <div className="mb-4 flex items-center gap-2">
                <TrendingDown className="h-4 w-4 text-red-500" />
                <h2 className="text-base font-semibold text-slate-900">性能比 Bottom 5</h2>
              </div>
              <div className="space-y-2">
                {bottomRanking.map((item, index) => (
                  <div
                    key={item.plantId}
                    className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                    onClick={() => {
                      const plant = plants.find(p => p.id === item.plantId)
                      if (plant) handlePlantClick(plant)
                    }}
                  >
                    <span className={cn(
                      'h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold',
                      'bg-red-100 text-red-600'
                    )}>
                      {item.rank}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-slate-900 truncate">{item.plantName}</div>
                      <div className="text-xs text-slate-500">{item.province}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-red-600">{(item.value * 100).toFixed(1)}%</div>
                      <div className={cn(
                        'text-xs flex items-center justify-end gap-0.5',
                        item.trend >= 0 ? 'text-emerald-600' : 'text-red-500'
                      )}>
                        {item.trend >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        {Math.abs(item.trend * 100).toFixed(2)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <PlantDrawer
        open={drawerOpen}
        onClose={() => {
          setDrawerOpen(false)
          setSelectedPlant(null)
        }}
        plantName={selectedPlant?.name || ''}
        province={selectedPlant?.province}
        capacity={selectedPlant?.capacity}
        efficiency={selectedPlant?.efficiency}
        temperature={selectedPlant?.temperature}
        irradiance={selectedPlant?.irradiance}
      />
    </Layout>
  )
}
