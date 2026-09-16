/**
 * THE COLOR ATELIER — ARCHITECTURAL PRICING CALCULATOR
 * Real-time square footage, scope, prep intensity, and coating grade estimator.
 */

document.addEventListener('DOMContentLoaded', () => {
  const calcForm = document.getElementById('pricingCalculatorForm');
  if (!calcForm) return;

  const projectTypeSelect = document.getElementById('calcProjectType');
  const sqftInput = document.getElementById('calcSqft');
  const sqftDisplay = document.getElementById('calcSqftDisplay');
  const prepConditionRadios = document.querySelectorAll('input[name="calcPrep"]');
  const paintGradeRadios = document.querySelectorAll('input[name="calcGrade"]');
  const cabinetDoorsInput = document.getElementById('calcCabinetDoors');
  const cabinetGroup = document.getElementById('cabinetInputsGroup');

  // Outputs
  const outputPriceRange = document.getElementById('calcResultRange');
  const outputDeposit = document.getElementById('calcResultDeposit');
  const outputDuration = document.getElementById('calcResultDuration');
  const outputCoats = document.getElementById('calcResultCoats');
  const btnApplyToQuote = document.getElementById('btnApplyEstimateToQuote');

  function calculateEstimate() {
    const projectType = projectTypeSelect ? projectTypeSelect.value : 'interior_room';
    const sqft = parseInt(sqftInput ? sqftInput.value : '450', 10);
    const cabinetDoors = parseInt(cabinetDoorsInput ? cabinetDoorsInput.value : '20', 10);

    // Selected Prep Multiplier
    let prepMultiplier = 1.0;
    prepConditionRadios.forEach(radio => {
      if (radio.checked) prepMultiplier = parseFloat(radio.value);
    });

    // Selected Grade Multiplier
    let gradeMultiplier = 1.0;
    paintGradeRadios.forEach(radio => {
      if (radio.checked) gradeMultiplier = parseFloat(radio.value);
    });

    let baseLow = 0;
    let baseHigh = 0;
    let durationDays = '1 - 2 Days';
    let coats = '2 Premium Coats + 1 Primer';

    if (projectType === 'interior_room') {
      // Room painting rate approx $2.80 - $3.80 per sqft of wall space
      baseLow = sqft * 2.85 * prepMultiplier * gradeMultiplier;
      baseHigh = sqft * 3.95 * prepMultiplier * gradeMultiplier;
      durationDays = sqft > 800 ? '2 - 3 Days' : '1 - 2 Days';
    } else if (projectType === 'whole_interior') {
      // Whole home rate approx $3.20 - $4.40 per sqft
      baseLow = sqft * 3.10 * prepMultiplier * gradeMultiplier;
      baseHigh = sqft * 4.30 * prepMultiplier * gradeMultiplier;
      durationDays = sqft > 2500 ? '5 - 7 Days' : '3 - 5 Days';
    } else if (projectType === 'exterior_envelope') {
      // Exterior envelope rate approx $3.60 - $5.10 per sqft
      baseLow = sqft * 3.50 * prepMultiplier * gradeMultiplier;
      baseHigh = sqft * 4.90 * prepMultiplier * gradeMultiplier;
      durationDays = sqft > 2500 ? '5 - 8 Days' : '3 - 5 Days';
    } else if (projectType === 'cabinet_refinishing') {
      // Cabinet refinishing per door/drawer $130 - $175
      baseLow = cabinetDoors * 135 * prepMultiplier * gradeMultiplier;
      baseHigh = cabinetDoors * 185 * prepMultiplier * gradeMultiplier;
      durationDays = cabinetDoors > 30 ? '4 - 5 Days' : '2 - 3 Days';
      coats = 'Industrial Polyurethane / Lacquer Conversion';
    }

    // Minimum benchmark
    if (baseLow < 450) baseLow = 450;
    if (baseHigh < 650) baseHigh = 650;

    const formattedLow = Math.round(baseLow / 25) * 25;
    const formattedHigh = Math.round(baseHigh / 25) * 25;
    const deposit = Math.round(formattedLow * 0.2);

    if (outputPriceRange) {
      outputPriceRange.textContent = `$${formattedLow.toLocaleString()} – $${formattedHigh.toLocaleString()}`;
    }
    if (outputDeposit) {
      outputDeposit.textContent = `$${deposit.toLocaleString()}`;
    }
    if (outputDuration) {
      outputDuration.textContent = durationDays;
    }
    if (outputCoats) {
      outputCoats.textContent = coats;
    }
  }

  // Event Listeners
  if (sqftInput && sqftDisplay) {
    sqftInput.addEventListener('input', () => {
      sqftDisplay.textContent = `${parseInt(sqftInput.value).toLocaleString()} sq. ft.`;
      calculateEstimate();
    });
  }

  if (projectTypeSelect) {
    projectTypeSelect.addEventListener('change', () => {
      const isCabinet = projectTypeSelect.value === 'cabinet_refinishing';
      if (cabinetGroup) {
        cabinetGroup.style.display = isCabinet ? 'block' : 'none';
      }
      const sqftGroup = document.getElementById('sqftInputGroup');
      if (sqftGroup) {
        sqftGroup.style.display = isCabinet ? 'none' : 'block';
      }
      calculateEstimate();
    });
  }

  prepConditionRadios.forEach(r => r.addEventListener('change', calculateEstimate));
  paintGradeRadios.forEach(r => r.addEventListener('change', calculateEstimate));
  if (cabinetDoorsInput) {
    cabinetDoorsInput.addEventListener('input', calculateEstimate);
  }

  // Pre-fill contact estimate button
  if (btnApplyToQuote) {
    btnApplyToQuote.addEventListener('click', () => {
      const type = projectTypeSelect ? projectTypeSelect.value : 'Interior';
      const range = outputPriceRange ? outputPriceRange.textContent : '';
      const sqft = sqftInput ? sqftInput.value : '';
      const params = new URLSearchParams({
        estimateType: type,
        estimateRange: range,
        estimateSqft: sqft
      });
      window.location.href = `contact.html?${params.toString()}`;
    });
  }

  // Initial calculation
  calculateEstimate();
});
