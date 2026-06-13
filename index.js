const manifest = {
  containerId: 1,
  destination: "Jakarta, Indonesia",
  weight: 700,
  unit: "lb",
  hazmat: false
}

const normalizeUnits = (manifest) => {
  let updatedManifest = { ...manifest };
  if (updatedManifest.unit == "lb") {
    updatedManifest.weight = updatedManifest.weight * 0.45;
    updatedManifest.unit = "kg";
  }
  return updatedManifest;
}

const validateManifest = (manifest) => {
  let newManifest = { ...manifest };
  let errors = {};

  if (newManifest.containerId === undefined) {
    errors.containerId = "Missing";
  } else if (typeof newManifest.containerId !== "number" || !Number.isInteger(newManifest.containerId) || newManifest.containerId <= 0) {
    errors.containerId = "Invalid";
  }

  if (newManifest.destination === undefined) {
    errors.destination = "Missing";
  } else if (typeof newManifest.destination !== "string" || newManifest.destination.trim() === "") {
    errors.destination = "Invalid";
  }

  if (newManifest.weight === undefined) {
    errors.weight = "Missing";
  } else if (typeof newManifest.weight !== "number" || newManifest.weight <= 0 || Number.isNaN(newManifest.weight)) {
    errors.weight = "Invalid";
  }

  if (newManifest.unit === undefined) {
    errors.unit = "Missing";
  } else if (newManifest.unit !== "lb" && newManifest.unit !== "kg") {
    errors.unit = "Invalid";
  }

  if (newManifest.hazmat === undefined) {
    errors.hazmat = "Missing";
  } else if (typeof newManifest.hazmat !== "boolean") {
    errors.hazmat = "Invalid";
  }

  return errors;
};

const processManifest = (manifest) => {
  const errors = validateManifest(manifest);
  if (Object.keys(errors).length == 0){
    console.log(`Validation success: ${manifest.containerId}`);
    const cleanManifest = normalizeUnits(manifest);
    console.log(`Total weight: ${cleanManifest.weight} kg`);
  } else {
     console.log(`Validation error: ${manifest.containerId}`);
     console.log(errors);
  }
}
