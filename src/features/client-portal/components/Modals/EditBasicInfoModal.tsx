import React from 'react';
import { useForm } from 'react-hook-form';
import { Modal } from '../../../../components/ui/Modal';
import { Input } from '../../../../components/ui/Input';
import { Checkbox } from '../../../../components/ui/Checkbox';
import { Button } from '../../../../components/ui/Button';
import { ClientProfile } from '../../../../types/clientPortal.types';

export interface EditBasicInfoModalProps {
  profile: ClientProfile;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: Partial<ClientProfile>) => void;
}

export const EditBasicInfoModal: React.FC<EditBasicInfoModalProps> = ({
  profile,
  isOpen,
  onClose,
  onSave,
}) => {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      fullName: profile.fullName,
      email: profile.email,
      phone: profile.phone,
      postcode: profile.postcode,
      sms: profile.notificationPreferences.sms,
      emailNotif: profile.notificationPreferences.email,
    },
  });

  const onSubmit = (data: any) => {
    onSave({
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      postcode: data.postcode,
      notificationPreferences: {
        sms: data.sms,
        email: data.emailNotif,
      },
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Account Information"
      description="Update your contact information and consultation alert preferences."
      maxWidth="md"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-2">
        <Input label="Full Name" {...register('fullName')} />
        <Input label="Email Address" type="email" {...register('email')} />
        <Input label="Mobile Phone" type="tel" {...register('phone')} />
        <Input label="Postcode" {...register('postcode')} />

        <div className="pt-2 border-t border-slate-100 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Notification Alerts
          </p>
          <Checkbox
            label={<span className="text-xs">SMS alerts for urgent consultation updates</span>}
            {...register('sms')}
          />
          <Checkbox
            label={<span className="text-xs">Email copies of enquiry responses & receipts</span>}
            {...register('emailNotif')}
          />
        </div>

        <div className="pt-4 flex justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            Save Changes
          </Button>
        </div>
      </form>
    </Modal>
  );
};
