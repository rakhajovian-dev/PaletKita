// @vitest-environment jsdom
import { expect, test } from 'vitest';
import { render } from '@testing-library/react';
import ColorModal from '../src/components/ColorModal';

test('toast dirender di dalam dialog', () => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  const noop = () => {};
  const view = render(<ColorModal hex="#7C4DFF" mode="info" onSave={noop} onCopy={noop} onClose={noop}><p>Disalin</p></ColorModal>);
  expect(view.getByText('Disalin').closest('dialog')).not.toBeNull();
});
