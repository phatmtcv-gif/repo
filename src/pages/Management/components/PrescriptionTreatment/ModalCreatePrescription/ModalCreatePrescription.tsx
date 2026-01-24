import { Form, Input, Popconfirm, Table } from 'antd';
import type React from 'react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { IconPlus, IconTrash02 } from '@/assets/Icons';
import { Button, Modal, Select } from '@/components/ui';
import {
  messageError,
  messageSuccess,
  useDoctorCreatePrescription,
  usePrescription,
  useUpdateDoctorPrescription
} from '@/hooks';
import { useAppointments } from '@/hooks';
import { AppointmentResponse, PrescriptionParams } from '@/types/book-appointment';
import { AppointmentStatus } from '@/types/book-appointment';
import { PrescriptionStatus } from '@/types/prescription';
import { DATE_FORMATS, ROUTES, SuccessPageTypes, formatDate } from '@/utils';

import { SearchOutlined } from '@ant-design/icons';

import styles from './ModalCreatePrescription.module.scss';

interface Medicine {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  usage: string;
}

interface PrescriptionModalProps {
  open: boolean;
  onClose: () => void;
  isUpdate?: boolean;
  prescriptionId?: number | null;
}

interface PatientOption {
  value: string;
  label: string;
  patient: AppointmentResponse;
}

interface SavedFormData {
  diagnosis: string;
  notes?: string;
}

export default function ModalCreatePrescription({ open, onClose, isUpdate, prescriptionId }: PrescriptionModalProps) {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [selectedPatient, setSelectedPatient] = useState<AppointmentResponse | null>(null);
  const [patientSearch, setPatientSearch] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [savedFormData, setSavedFormData] = useState<SavedFormData | null>(null);
  const [medicines, setMedicines] = useState<Medicine[]>([
    {
      id: '1',
      name: '',
      quantity: 0,
      unit: '',
      usage: ''
    }
  ]);

  const { prescription: prescriptionData } = usePrescription(prescriptionId);
  const isReadOnly = !!(isUpdate && prescriptionData && prescriptionData.status !== PrescriptionStatus.NEW);

  const handleAddMedicine = () => {
    if (isReadOnly) return;
    const newMedicine: Medicine = {
      id: Date.now().toString(),
      name: '',
      quantity: 0,
      unit: '',
      usage: ''
    };
    setMedicines([...medicines, newMedicine]);
  };

  const { items: appointments, refreshAll } = useAppointments({
    limit: 100,
    status: AppointmentStatus.COMPLETED,
    is_prescribed: false
  });

  useEffect(() => {
    if (open) {
      refreshAll();
    }
  }, [open]);

  useEffect(() => {
    if (prescriptionId && isUpdate && prescriptionData) {
      setSelectedPatient(
        appointments.find((p) => p.patient_id?.toString() === prescriptionData?.patient.id.toString()) || null
      );
      form.setFieldsValue({ patientId: prescriptionData?.patient.full_name || '' });
      form.setFieldsValue({
        diagnosis: prescriptionData?.diagnosis,
        notes: prescriptionData?.notes
      });
      setMedicines(
        prescriptionData?.items.map((item) => ({
          id: item.drug_id?.toString() || '',
          name: item.drug_name || '',
          quantity: item.quantity || 0,
          unit: item.unit || '',
          usage: item.dosage || ''
        })) || []
      );
    }
  }, [prescriptionId, isUpdate, prescriptionData, appointments]);

  const handleDeleteMedicine = (id: string) => {
    if (isReadOnly) return;
    setMedicines(medicines.filter((med) => med.id !== id));
  };

  const handleMedicineChange = (id: string, field: keyof Medicine, value: string | number) => {
    if (isReadOnly) return;
    setMedicines(medicines.map((med) => (med.id === id ? { ...med, [field]: value } : med)));
  };

  const columns = [
    {
      title: 'Tên thuốc',
      dataIndex: 'name',
      key: 'name',
      render: (_, record: Medicine) => (
        <Input
          className={styles.medicineInput}
          value={record.name}
          readOnly={isReadOnly}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleMedicineChange(record.id, 'name', e.target.value)}
          placeholder='Nhập tên thuốc'
        />
      )
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      key: 'quantity',
      width: '100px',
      render: (_, record: Medicine) => (
        <Input
          className={styles.medicineInput}
          type='number'
          value={record.quantity}
          readOnly={isReadOnly}
          onChange={(e) => handleMedicineChange(record.id, 'quantity', Number(e.target.value))}
          placeholder='VD: 4'
          min={1}
        />
      )
    },
    {
      title: 'Đơn vị',
      dataIndex: 'unit',
      key: 'unit',
      width: '100px',
      render: (_, record: Medicine) => (
        <Select
          className={styles.medicineSelect}
          value={record.unit}
          disabled={isReadOnly}
          onChange={(value) => handleMedicineChange(record.id, 'unit', value)}
          placeholder='VD: Viên'
          options={[
            { label: 'Viên', value: 'Viên' },
            { label: 'Chai', value: 'Chai' },
            { label: 'Hộp', value: 'Hộp' },
            { label: 'Gói', value: 'Gói' }
          ]}
        />
      )
    },
    {
      title: 'Cách dùng',
      dataIndex: 'usage',
      key: 'usage',
      render: (_, record: Medicine) => (
        <Input
          className={styles.medicineInput}
          value={record.usage}
          readOnly={isReadOnly}
          onChange={(e) => handleMedicineChange(record.id, 'usage', e.target.value)}
          placeholder='Nhập cách dùng'
          type='text'
        />
      )
    },
    {
      title: '',
      key: 'action',
      width: '50px',
      render: (_, record: Medicine) => (
        <Popconfirm
          title='Xóa thuốc'
          description='Bạn có chắc chắn muốn xóa thuốc này?'
          onConfirm={() => handleDeleteMedicine(record.id)}
          okText='Có'
          cancelText='Không'
          disabled={isReadOnly}
        >
          <Button variant='outlined' icon={<IconTrash02 />} className={styles.deleteButton} disabled={isReadOnly} />
        </Popconfirm>
      )
    }
  ];

  const { createPrescription, isLoading } = useDoctorCreatePrescription();
  const { updatePrescription: updateDoctorPrescription, isLoading: isUpdating } = useUpdateDoctorPrescription({
    prescriptionId: prescriptionId as number
  });

  const validateMedicines = (): boolean => {
    if (!medicines || medicines.length === 0) {
      messageError('Vui lòng thêm ít nhất một loại thuốc');
      return false;
    }

    const invalidMedicines = medicines.filter(
      (medicine) =>
        !medicine.name?.trim() ||
        !medicine.quantity ||
        medicine.quantity <= 0 ||
        !medicine.unit?.trim() ||
        !medicine.usage?.trim()
    );

    if (invalidMedicines.length > 0) {
      messageError('Vui lòng điền đầy đủ thông tin cho tất cả các loại thuốc (tên, số lượng, đơn vị, cách dùng)');
      return false;
    }

    return true;
  };

  const handleValidateAndShowSummary = async () => {
    if (isReadOnly) {
      return;
    }
    try {
      await form.validateFields();

      if ((!selectedPatient || !selectedPatient.id) && !isUpdate) {
        messageError('Vui lòng chọn bệnh nhân');
        form.setFields([{ name: 'patientId', errors: ['Vui lòng chọn bệnh nhân'] }]);
        return;
      }

      const formData = form.getFieldsValue();
      if (!formData.diagnosis || !formData.diagnosis.trim()) {
        messageError('Vui lòng nhập chẩn đoán bệnh án');
        form.setFields([{ name: 'diagnosis', errors: ['Vui lòng nhập chẩn đoán bệnh án'] }]);
        return;
      }

      if (!validateMedicines()) {
        return;
      }

      // Save form data before hiding the form
      setSavedFormData({
        diagnosis: formData.diagnosis,
        notes: formData.notes
      });

      // Show summary view
      setShowSummary(true);
    } catch (error) {
      console.error('Validation error:', error);
    }
  };

  const handleCreatePrescription = async () => {
    if (isReadOnly) {
      return;
    }
    try {
      // Use saved form data
      if (!savedFormData || !savedFormData.diagnosis || !savedFormData.diagnosis.trim()) {
        messageError('Vui lòng nhập chẩn đoán bệnh án');
        setShowSummary(false);
        return;
      }

      const prescriptionParams: PrescriptionParams = {
        appointment_id: selectedPatient?.id,
        diagnosis: savedFormData.diagnosis.trim(),
        items: medicines.map((medicine) => ({
          drug_name: medicine.name.trim(),
          quantity: medicine.quantity,
          unit: medicine.unit.trim(),
          dosage: medicine.usage.trim()
        })),
        notes: savedFormData.notes || ''
      };

      const response = isUpdate
        ? await updateDoctorPrescription(prescriptionParams)
        : await createPrescription(prescriptionParams);
      if (response.data?.id) {
        messageSuccess(isUpdate ? 'Cập nhật đơn thuốc thành công' : 'Tạo đơn thuốc thành công');
        form.resetFields();
        setSelectedPatient(null);
        setPatientSearch('');
        setShowSummary(false);
        setSavedFormData(null);
        setMedicines([
          {
            id: '1',
            name: '',
            quantity: 0,
            unit: '',
            usage: ''
          }
        ]);

        // Check if prescription already has pharmacy selected
        const hasPharmacy = response.data?.pharmacy_id || prescriptionData?.pharmacy_id;

        if (hasPharmacy) {
          // If pharmacy already selected, go to success page
          navigate(ROUTES.SUCCESS_BOOKING);
          navigate(ROUTES.SUCCESS_BOOKING, {
            state: {
              type: SuccessPageTypes.PHARMACY_PRESCRIPTION,
              data: {
                pharmacyName: response.data?.pharmacy_name || ''
              }
            }
          });
        } else {
          // If no pharmacy, go to pharmacy select page
          navigate(ROUTES.PHARMACY_SELECT + `?prescription_id=${response.data?.id}`);
        }
        onClose();
      }
    } catch (error) {
      console.error('Create prescription error:', error);
    }
  };

  const handleBackToEdit = () => {
    setShowSummary(false);
  };

  const filteredPatients = appointments.filter(
    (patient) =>
      patient.patient_name.toLowerCase().includes(patientSearch.toLowerCase()) ||
      patient?.phone?.includes(patientSearch)
  );

  const patientOptions: PatientOption[] = filteredPatients.map((patient) => ({
    value: patient.id.toString(),
    label: patient.patient_name,
    patient: patient
  }));

  const renderPatientOption = (option: PatientOption) => {
    const value = option?.value;
    if (!value) return <span>{option?.label}</span>;
    const patientOption = patientOptions.find((p) => p.value === value);
    const patient = patientOption?.patient;
    if (!patient) return <span>{option?.label}</span>;
    return (
      <div className={styles.patientOption}>
        <div className={styles.patientOptionName}>{patient.patient_name}</div>
        <div className={styles.patientOptionMeta}>
          <span className={styles.patientPhoneBadge}>{patient.phone}</span>
          <span className={styles.patientAppointment}>
            {formatDate(patient.created_at, DATE_FORMATS.DATE_TIME_WITHOUT_SECONDS)}
          </span>
        </div>
      </div>
    );
  };

  const tagRender = (props: { label?: React.ReactNode; value: string | number; onClose?: () => void }) => {
    const { label, value, onClose } = props;
    const patient = patientOptions.find((p) => p.value === value)?.patient;
    if (!patient) return <span>{label}</span>;
    return (
      <div className={styles.selectedPatient} onClick={(e) => e.stopPropagation()}>
        <span className={styles.selectedPatientName}>{patient.patient_name}</span>
        <div className={styles.selectedPatientMetaContainer}>
          <span className={styles.selectedPatientPhoneBadge}>{patient.phone}</span>
          <span className={styles.selectedPatientAppointment}>
            {formatDate(patient.created_at, DATE_FORMATS.DATE_TIME_WITHOUT_SECONDS)}
          </span>
          {onClose && (
            <span className={styles.tagClose} onClick={onClose}>
              ×
            </span>
          )}
        </div>
      </div>
    );
  };

  const summaryColumns = [
    {
      title: 'Tên thuốc',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <span>{text}</span>
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      key: 'quantity',
      width: '100px',
      render: (text: number) => <span>{text}</span>
    },
    {
      title: 'Đơn vị',
      dataIndex: 'unit',
      key: 'unit',
      width: '100px',
      render: (text: string) => <span>{text}</span>
    },
    {
      title: 'Cách dùng',
      dataIndex: 'usage',
      key: 'usage',
      render: (text: string) => <span>{text}</span>
    }
  ];

  const handleModalClose = () => {
    form.resetFields();
    setSelectedPatient(null);
    setPatientSearch('');
    setShowSummary(false);
    setSavedFormData(null);
    setMedicines([
      {
        id: '1',
        name: '',
        quantity: 0,
        unit: '',
        usage: ''
      }
    ]);
    setDropdownOpen(false);
    onClose();
  };

  return (
    <Modal
      title={isUpdate ? (isReadOnly ? 'Chi tiết đơn thuốc' : 'Cập nhật đơn thuốc') : 'Tạo đơn thuốc'}
      open={open}
      onCancel={handleModalClose}
      width={800}
      footer={!showSummary && !isReadOnly}
      className={styles.ModalCreatePrescription}
      okText={isUpdate ? 'Cập nhật đơn thuốc' : 'Tạo đơn thuốc'}
      onOk={handleValidateAndShowSummary}
      cancelText='Huỷ'
      confirmLoading={isLoading || isUpdating}
    >
      {!showSummary ? (
        <Form form={form} className={styles.form}>
          <div className={styles.headerSection}>
            <Form.Item
              label='Tên bệnh nhân'
              name='patientId'
              layout='horizontal'
              className={styles.formItem}
              rules={[{ required: true, message: 'Vui lòng chọn bệnh nhân' }]}
            >
              <Select
                mode='multiple'
                className={styles.select}
                placeholder='Chọn bệnh nhân'
                showSearch
                disabled={isUpdate}
                open={dropdownOpen}
                onDropdownVisibleChange={setDropdownOpen}
                // searchValue={patientSearch}
                onSearch={setPatientSearch}
                value={selectedPatient ? [selectedPatient.id] : []}
                onChange={(values) => {
                  const validValues = Array.isArray(values)
                    ? values.filter((v) => appointments.some((p) => p.id.toString() === v))
                    : [];
                  const lastValue = validValues.length > 0 ? validValues[validValues.length - 1] : null;

                  if (lastValue) {
                    const patient = appointments.find((p) => p.id.toString() === lastValue);
                    setSelectedPatient(patient || null);
                    form.setFieldsValue({ patientId: patient?.id.toString() || '' });
                    setDropdownOpen(false);
                  } else {
                    setSelectedPatient(null);
                    form.setFieldsValue({ patientId: '' });
                  }
                }}
                maxTagCount={1}
                options={patientOptions.filter((p) => p.value).map((p) => ({ value: p.value, label: p.label }))}
                optionRender={(option: unknown) => {
                  return renderPatientOption(option as PatientOption);
                }}
                tagRender={tagRender}
                dropdownRender={(menu) => (
                  <>
                    <div className={styles.searchWrapper}>
                      <SearchOutlined className={styles.searchIcon} />
                      <Input
                        placeholder='Tìm kiếm bệnh nhân'
                        value={patientSearch}
                        onChange={(e) => setPatientSearch(e.target.value)}
                        className={styles.searchInput}
                        onClick={(e) => e.stopPropagation()}
                        onMouseDown={(e) => e.stopPropagation()}
                      />
                    </div>
                    {menu}
                  </>
                )}
                notFoundContent={
                  patientSearch ? (
                    <div className={styles.noResults}>Không tìm thấy bệnh nhân</div>
                  ) : (
                    <div className={styles.noResults}>Chưa có bệnh nhân</div>
                  )
                }
                filterOption={false}
              />
            </Form.Item>
          </div>

          <Form.Item
            name='diagnosis'
            label='Chẩn đoán bệnh án'
            layout='vertical'
            className={styles.diagnosisItem}
            rules={[
              { required: true, message: 'Vui lòng nhập chẩn đoán bệnh án' },
              { whitespace: true, message: 'Chẩn đoán bệnh án không được để trống' }
            ]}
          >
            <Input.TextArea
              placeholder='Nhập chẩn đoán bệnh án'
              autoSize={{ minRows: 1, maxRows: 5 }}
              className={styles.textarea}
              readOnly={isReadOnly}
            />
          </Form.Item>

          {!isReadOnly && (
            <div className={styles.medicinesButtonGroup}>
              <Button
                variant='outlined'
                icon={<IconPlus type='primary' />}
                onClick={handleAddMedicine}
                className={styles.addButton}
              >
                Thêm thuốc
              </Button>
            </div>
          )}

          <div className={styles.tableContainer}>
            <Table
              dataSource={medicines}
              columns={columns}
              rowKey='id'
              pagination={false}
              bordered
              className={styles.medicinesTable}
            />
          </div>
        </Form>
      ) : (
        <div className={styles.summaryContainer}>
          <div className={styles.summaryHeader}>
            <div className={styles.summaryPatientInfo}>
              <div className={styles.summaryLabel}>Tên bệnh nhân</div>
              <div className={styles.summaryPatientDetails}>
                <span className={styles.summaryPatientName}>
                  {selectedPatient?.patient_name || prescriptionData?.patient?.full_name}
                </span>
                <span className={styles.summaryPatientPhone}>
                  {selectedPatient?.phone || prescriptionData?.patient?.phone}
                </span>
                <span className={styles.summaryPatientTime}>
                  {selectedPatient?.created_at
                    ? formatDate(selectedPatient.created_at, DATE_FORMATS.DATE_TIME_WITHOUT_SECONDS)
                    : prescriptionData?.created_at
                      ? formatDate(prescriptionData.created_at, DATE_FORMATS.DATE_TIME_WITHOUT_SECONDS)
                      : ''}
                </span>
              </div>
            </div>
          </div>

          <div className={styles.summaryDiagnosis}>
            <div className={styles.summaryLabel}>Chẩn đoán bệnh án</div>
            <div className={styles.summaryDiagnosisText}>{savedFormData?.diagnosis || ''}</div>
          </div>

          <div className={styles.summaryTableContainer}>
            <Table
              dataSource={medicines}
              columns={summaryColumns}
              rowKey='id'
              pagination={false}
              bordered
              className={styles.summaryTable}
            />
          </div>

          <div className={styles.summaryActions}>
            <Button variant='outlined' onClick={handleBackToEdit} className={styles.backButton}>
              Chỉnh đơn
            </Button>
            <Button
              variant='filled'
              onClick={handleCreatePrescription}
              loading={isLoading || isUpdating}
              className={styles.findPharmacyButton}
            >
              {isUpdate && prescriptionData?.pharmacy_id ? 'Cập nhật đơn thuốc' : 'Tìm nhà thuốc'}
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
