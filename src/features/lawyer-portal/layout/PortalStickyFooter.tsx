import React from 'react';
import { Button } from '@/components/ui/Button';

interface PortalStickyFooterProps {
  onCancel: () => void;
  onSave: () => void;
  saving?: boolean;
  dirty?: boolean;
}

export const PortalStickyFooter: React.FC<PortalStickyFooterProps> = ({
  onCancel,
  onSave,
  saving = false,
  dirty = false,
}) => (
  <div className="sticky bottom-0 z-10 bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3">
    <Button variant="outline" onClick={onCancel} disabled={saving}>
      Cancel
    </Button>
    <Button onClick={onSave} isLoading={saving} disabled={!dirty || saving}>
      Save changes
    </Button>
  </div>
);
