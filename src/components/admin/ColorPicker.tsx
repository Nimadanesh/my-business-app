"use client";

// https://oleksii-s.dev/blog/how-to-build-color-input-in-payload-cms-3

// - Cannot destructure property 'config' of '(0 , {imported module [project]/nodemodules/@payloadcms/ui/dist/exports/client/chunk-PKQOCWZD.js [app-client] (ecmascript)}.b)(...)' as it is undefined.
// - https://www.reddit.com/r/PayloadCMS/comments/1i2etnr/error_using_usefield_in_a_custom_field_component/
// - in case it happend again, make sure your are using the latest payload versin and run: npm cache clean --force ; rm -rf node_modules ; npm i

import { useField, TextInput } from "@payloadcms/ui";

const ColorPicker = ({
  field: { label, required = false },
  path,
}: {
  field: { label: string; required?: boolean };
  path: string;
}) => {
  const { value, setValue } = useField<string>({ path });

  return (
    <div>
      <label className="field-label">
        {label} {required && <span className="required">*</span>}
      </label>
      <div className="flex gap-4 my-2">
        <input
          type="color"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-10 h-10"
        />
        <div className="w-full">
          <TextInput
            label=""
            path={path}
            onChange={(e: { target: { value: string } }) => setValue(e.target.value)}
            value={value}
          />
        </div>
      </div>
    </div>
  );
};

export default ColorPicker;
