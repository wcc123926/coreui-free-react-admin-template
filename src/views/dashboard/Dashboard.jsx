import React from 'react'
import classNames from 'classnames'

import {
  CAvatar,
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
  CCardHeader,
  CCol,
  CProgress,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CBadge,
  CWidgetStatsB,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cibCcAmex,
  cibCcApplePay,
  cibCcMastercard,
  cibCcPaypal,
  cibCcStripe,
  cibCcVisa,
  cibGoogle,
  cibFacebook,
  cibLinkedin,
  cifBr,
  cifEs,
  cifFr,
  cifIn,
  cifPl,
  cifUs,
  cibTwitter,
  cilCloudDownload,
  cilPeople,
  cilUser,
  cilUserFemale,
  cilArrowUp,
  cilArrowDown,
  cilChartLine,
  cilDollar,
  cilShieldAlt,
  cilCart,
} from '@coreui/icons'

import avatar1 from 'src/assets/images/avatars/1.jpg'
import avatar2 from 'src/assets/images/avatars/2.jpg'
import avatar3 from 'src/assets/images/avatars/3.jpg'
import avatar4 from 'src/assets/images/avatars/4.jpg'
import avatar5 from 'src/assets/images/avatars/5.jpg'
import avatar6 from 'src/assets/images/avatars/6.jpg'

import WidgetsBrand from '../widgets/WidgetsBrand'
import WidgetsDropdown from '../widgets/WidgetsDropdown'
import MainChart from './MainChart'

const Dashboard = () => {
  const progressExample = [
    { title: '访问量', value: '12.5万次', percent: 40, color: 'success', change: '+12.3%', trend: 'up' },
    { title: '独立访客', value: '8.2万次', percent: 20, color: 'info', change: '+8.7%', trend: 'up' },
    { title: '页面浏览', value: '35.6万次', percent: 60, color: 'warning', change: '+15.2%', trend: 'up' },
    { title: '新用户注册', value: '3,456人', percent: 80, color: 'danger', change: '+5.4%', trend: 'up' },
    { title: '平均停留时长', value: '3分25秒', percent: 40.15, color: 'primary', change: '-2.1%', trend: 'down' },
  ]

  const weeklySalesData = [
    { title: '周一', value1: 12450, value2: 8950, label1: '销售额', label2: '订单数' },
    { title: '周二', value1: 15680, value2: 11200, label1: '销售额', label2: '订单数' },
    { title: '周三', value1: 13250, value2: 9800, label1: '销售额', label2: '订单数' },
    { title: '周四', value1: 18900, value2: 13500, label1: '销售额', label2: '订单数' },
    { title: '周五', value1: 22450, value2: 15800, label1: '销售额', label2: '订单数' },
    { title: '周六', value1: 28600, value2: 20100, label1: '销售额', label2: '订单数' },
    { title: '周日', value1: 19800, value2: 14200, label1: '销售额', label2: '订单数' },
  ]

  const userDemographics = [
    { title: '男性用户', icon: cilUser, value: 58, count: '14,250人' },
    { title: '女性用户', icon: cilUserFemale, value: 42, count: '10,318人' },
  ]

  const trafficSources = [
    { title: '自然搜索', icon: cibGoogle, percent: 56, value: '191,235', change: '+12.5%' },
    { title: '社交媒体', icon: cibFacebook, percent: 15, value: '51,223', change: '+8.3%' },
    { title: '直接访问', icon: cibTwitter, percent: 11, value: '37,564', change: '-3.2%' },
    { title: '外部链接', icon: cibLinkedin, percent: 8, value: '27,319', change: '+15.7%' },
  ]

  const recentOrders = [
    {
      orderId: 'ORD-20240710-001',
      avatar: { src: avatar1, status: 'success' },
      customer: {
        name: '张伟',
        status: 'VIP',
      },
      product: '高级会员年卡',
      amount: '¥1,299.00',
      status: '已完成',
      statusColor: 'success',
      time: '10秒前',
    },
    {
      orderId: 'ORD-20240710-002',
      avatar: { src: avatar2, status: 'danger' },
      customer: {
        name: '李娜',
        status: '普通',
      },
      product: '基础会员月卡',
      amount: '¥99.00',
      status: '待支付',
      statusColor: 'warning',
      time: '5分钟前',
    },
    {
      orderId: 'ORD-20240710-003',
      avatar: { src: avatar3, status: 'warning' },
      customer: { name: '王强', status: '新用户' },
      product: '专业会员季卡',
      amount: '¥399.00',
      status: '处理中',
      statusColor: 'info',
      time: '1小时前',
    },
    {
      orderId: 'ORD-20240710-004',
      avatar: { src: avatar4, status: 'secondary' },
      customer: { name: '刘芳', status: 'VIP' },
      product: '企业版年卡',
      amount: '¥2,999.00',
      status: '已取消',
      statusColor: 'danger',
      time: '2小时前',
    },
    {
      orderId: 'ORD-20240710-005',
      avatar: { src: avatar5, status: 'success' },
      customer: {
        name: '陈明',
        status: '普通',
      },
      product: '高级会员月卡',
      amount: '¥199.00',
      status: '已完成',
      statusColor: 'success',
      time: '3小时前',
    },
    {
      orderId: 'ORD-20240710-006',
      avatar: { src: avatar6, status: 'danger' },
      customer: {
        name: '赵丽',
        status: '新用户',
      },
      product: '基础会员年卡',
      amount: '¥599.00',
      status: '待发货',
      statusColor: 'primary',
      time: '4小时前',
    },
  ]

  const quickStats = [
    { title: '今日成交', value: '¥85,640', icon: cilDollar, color: 'primary', change: '+12.5%', trend: 'up' },
    { title: '今日订单', value: '328单', icon: cilCart, color: 'success', change: '+8.3%', trend: 'up' },
    { title: '活跃用户', value: '2,456人', icon: cilPeople, color: 'info', change: '-2.1%', trend: 'down' },
    { title: '转化率', value: '4.2%', icon: cilChartLine, color: 'warning', change: '+0.5%', trend: 'up' },
  ]

  return (
    <>
      <WidgetsDropdown className="mb-4" />
      
      <CRow xs={{ gutter: 4 }} className="mb-4">
        {quickStats.map((item, index) => (
          <CCol sm={6} xl={3} key={index}>
            <CWidgetStatsB
              value={item.value}
              title={item.title}
              color={item.color}
              inverse
              progress={{ value: 75 + index * 5 }}
              className="text-white"
            >
              <div className="d-flex justify-content-between align-items-center">
                <CIcon icon={item.icon} width={36} />
                <div className="d-flex align-items-center">
                  <CIcon 
                    icon={item.trend === 'up' ? cilArrowUp : cilArrowDown} 
                    className={`me-1 ${item.trend === 'up' ? 'text-white' : 'text-white'}`}
                    width={16}
                  />
                  <span className="small">{item.change}</span>
                </div>
              </div>
            </CWidgetStatsB>
          </CCol>
        ))}
      </CRow>

      <CCard className="mb-4">
        <CCardBody>
          <CRow>
            <CCol sm={5}>
              <h4 id="traffic" className="card-title mb-0">
                流量趋势分析
              </h4>
              <div className="small text-body-secondary">2024年1月 - 2024年7月</div>
            </CCol>
            <CCol sm={7} className="d-none d-md-block">
              <CButton color="primary" className="float-end">
                <CIcon icon={cilCloudDownload} /> 导出报告
              </CButton>
              <CButtonGroup className="float-end me-3">
                {['日', '周', '月', '年'].map((value) => (
                  <CButton
                    color="outline-secondary"
                    key={value}
                    className="mx-0"
                    active={value === '月'}
                  >
                    {value}
                  </CButton>
                ))}
              </CButtonGroup>
            </CCol>
          </CRow>
          <MainChart />
        </CCardBody>
        <CCardFooter>
          <CRow
            xs={{ cols: 1, gutter: 4 }}
            sm={{ cols: 2 }}
            lg={{ cols: 4 }}
            xl={{ cols: 5 }}
            className="mb-2 text-center"
          >
            {progressExample.map((item, index, items) => (
              <CCol
                className={classNames({
                  'd-none d-xl-block': index + 1 === items.length,
                })}
                key={index}
              >
                <div className="text-body-secondary fw-medium">{item.title}</div>
                <div className="fw-semibold text-truncate mb-1">
                  {item.value} 
                  <CIcon 
                    icon={item.trend === 'up' ? cilArrowUp : cilArrowDown} 
                    className={`ms-2 ${item.trend === 'up' ? 'text-success' : 'text-danger'}`}
                    width={14}
                  />
                  <span className={`ms-1 small ${item.trend === 'up' ? 'text-success' : 'text-danger'}`}>
                    {item.change}
                  </span>
                </div>
                <CProgress thin className="mt-1" color={item.color} value={item.percent} />
              </CCol>
            ))}
          </CRow>
        </CCardFooter>
      </CCard>

      <WidgetsBrand className="mb-4" withCharts />

      <CRow>
        <CCol xs={12} lg={6}>
          <CCard className="mb-4">
            <CCardHeader>
              <div className="d-flex justify-content-between align-items-center">
                <span className="fw-medium">销售与订单趋势</span>
                <CBadge color="info">本周</CBadge>
              </div>
            </CCardHeader>
            <CCardBody>
              <CRow>
                <CCol xs={6}>
                  <div className="border-start border-start-4 border-start-info py-2 px-3">
                    <div className="text-body-secondary text-truncate small">本周销售额</div>
                    <div className="fs-5 fw-semibold">¥131,130</div>
                    <div className="small text-success">
                      <CIcon icon={cilArrowUp} width={12} className="me-1" />
                      +18.2% 较上周
                    </div>
                  </div>
                </CCol>
                <CCol xs={6}>
                  <div className="border-start border-start-4 border-start-success py-2 px-3">
                    <div className="text-body-secondary text-truncate small">本周订单数</div>
                    <div className="fs-5 fw-semibold">93,650</div>
                    <div className="small text-success">
                      <CIcon icon={cilArrowUp} width={12} className="me-1" />
                      +12.5% 较上周
                    </div>
                  </div>
                </CCol>
              </CRow>
              <hr className="mt-4 mb-3" />
              
              {weeklySalesData.map((item, index) => {
                const maxValue = Math.max(...weeklySalesData.map(d => d.value1));
                const maxValue2 = Math.max(...weeklySalesData.map(d => d.value2));
                const percent1 = (item.value1 / maxValue) * 100;
                const percent2 = (item.value2 / maxValue2) * 100;
                
                return (
                  <div className="progress-group mb-3" key={index}>
                    <div className="progress-group-prepend">
                      <span className="text-body-secondary small fw-medium">{item.title}</span>
                    </div>
                    <div className="d-flex justify-content-between small text-body-secondary mb-1">
                      <span>{item.label1}: ¥{item.value1.toLocaleString()}</span>
                      <span>{item.label2}: {item.value2.toLocaleString()}</span>
                    </div>
                    <div className="progress-group-bars">
                      <CProgress thin color="info" value={percent1} />
                      <CProgress thin color="success" value={percent2} />
                    </div>
                  </div>
                );
              })}
              
              <div className="mt-4 d-flex justify-content-center gap-4">
                <div className="d-flex align-items-center">
                  <span className="d-inline-block w-3 h-3 bg-info rounded me-2"></span>
                  <span className="small text-body-secondary">销售额</span>
                </div>
                <div className="d-flex align-items-center">
                  <span className="d-inline-block w-3 h-3 bg-success rounded me-2"></span>
                  <span className="small text-body-secondary">订单数</span>
                </div>
              </div>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol xs={12} lg={6}>
          <CCard className="mb-4">
            <CCardHeader>
              <div className="d-flex justify-content-between align-items-center">
                <span className="fw-medium">用户分析</span>
                <CBadge color="success">实时</CBadge>
              </div>
            </CCardHeader>
            <CCardBody>
              <CRow>
                <CCol xs={6}>
                  <div className="border-start border-start-4 border-start-warning py-2 px-3">
                    <div className="text-body-secondary text-truncate small">总用户数</div>
                    <div className="fs-5 fw-semibold">24,568</div>
                    <div className="small text-success">
                      <CIcon icon={cilArrowUp} width={12} className="me-1" />
                      +12% 月增长
                    </div>
                  </div>
                </CCol>
                <CCol xs={6}>
                  <div className="border-start border-start-4 border-start-danger py-2 px-3">
                    <div className="text-body-secondary text-truncate small">活跃用户</div>
                    <div className="fs-5 fw-semibold">18,420</div>
                    <div className="small text-danger">
                      <CIcon icon={cilArrowDown} width={12} className="me-1" />
                      -3.2% 较上月
                    </div>
                  </div>
                </CCol>
              </CRow>

              <hr className="mt-4 mb-3" />

              <h6 className="text-body-secondary mb-3">用户性别分布</h6>
              {userDemographics.map((item, index) => (
                <div className="progress-group mb-3" key={index}>
                  <div className="progress-group-header">
                    <CIcon className="me-2" icon={item.icon} size="lg" />
                    <span className="fw-medium">{item.title}</span>
                    <span className="ms-auto fw-semibold">{item.value}%</span>
                  </div>
                  <div className="small text-body-secondary mb-1">{item.count}</div>
                  <div className="progress-group-bars">
                    <CProgress thin color="warning" value={item.value} height={8} />
                  </div>
                </div>
              ))}

              <hr className="mt-4 mb-3" />

              <h6 className="text-body-secondary mb-3">流量来源分布</h6>
              {trafficSources.map((item, index) => {
                const isPositive = item.change.startsWith('+');
                return (
                  <div className="progress-group mb-3" key={index}>
                    <div className="progress-group-header">
                      <CIcon className="me-2" icon={item.icon} size="lg" />
                      <span className="fw-medium">{item.title}</span>
                      <span className="ms-auto fw-semibold">
                        {item.value}{' '}
                        <span className={`small ${isPositive ? 'text-success' : 'text-danger'}`}>
                          ({item.change})
                        </span>
                      </span>
                    </div>
                    <div className="progress-group-bars">
                      <CProgress thin color="success" value={item.percent} height={8} />
                    </div>
                  </div>
                );
              })}
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardHeader>
              <div className="d-flex justify-content-between align-items-center">
                <span className="fw-medium">最近订单</span>
                <CButton color="link" className="p-0">查看全部 →</CButton>
              </div>
            </CCardHeader>
            <CCardBody>
              <CTable align="middle" className="mb-0" hover responsive>
                <CTableHead className="text-nowrap bg-body-tertiary">
                  <CTableRow>
                    <CTableHeaderCell className="text-center">
                      <CIcon icon={cilCart} />
                    </CTableHeaderCell>
                    <CTableHeaderCell>订单编号</CTableHeaderCell>
                    <CTableHeaderCell>客户</CTableHeaderCell>
                    <CTableHeaderCell>商品</CTableHeaderCell>
                    <CTableHeaderCell className="text-end">金额</CTableHeaderCell>
                    <CTableHeaderCell className="text-center">状态</CTableHeaderCell>
                    <CTableHeaderCell>时间</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {recentOrders.map((item, index) => (
                    <CTableRow key={index}>
                      <CTableDataCell className="text-center">
                        <CAvatar size="md" src={item.avatar.src} status={item.avatar.status} />
                      </CTableDataCell>
                      <CTableDataCell>
                        <div className="fw-medium">{item.orderId}</div>
                      </CTableDataCell>
                      <CTableDataCell>
                        <div>{item.customer.name}</div>
                        <div className="small text-body-secondary">
                          <CBadge color={item.customer.status === 'VIP' ? 'warning' : item.customer.status === '新用户' ? 'info' : 'secondary'}>
                            {item.customer.status}
                          </CBadge>
                        </div>
                      </CTableDataCell>
                      <CTableDataCell>
                        <div className="text-truncate" style={{ maxWidth: '200px' }}>{item.product}</div>
                      </CTableDataCell>
                      <CTableDataCell className="text-end">
                        <div className="fw-semibold">{item.amount}</div>
                      </CTableDataCell>
                      <CTableDataCell className="text-center">
                        <CBadge color={item.statusColor}>{item.status}</CBadge>
                      </CTableDataCell>
                      <CTableDataCell>
                        <div className="small text-body-secondary text-nowrap">下单时间</div>
                        <div className="fw-medium text-nowrap">{item.time}</div>
                      </CTableDataCell>
                    </CTableRow>
                  ))}
                </CTableBody>
              </CTable>
            </CCardBody>
            <CCardFooter className="d-flex justify-content-between align-items-center">
              <div className="small text-body-secondary">
                共 <span className="fw-medium">1,234</span> 条订单记录
              </div>
              <CButton color="primary" size="sm">
                管理订单
              </CButton>
            </CCardFooter>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}

export default Dashboard
