const DEFAULT_INT_MAX = 70;
const DEFAULT_EXT_MAX = 80;

function isPassed(internal, external, intMax, extMax) {
  return (
    internal >= 0.25 * intMax &&
    external >= 0.25 * extMax &&
    internal + external >= 0.4 * (intMax + extMax)
  );
}

function getGrade(percent) {
  if (percent >= 95) return { gp:10, lg:"O", perf:"Excellent" };
  if (percent >= 85) return { gp:9, lg:"A+", perf:"Very Good" };
  if (percent >= 75) return { gp:8, lg:"A", perf:"Good" };
  if (percent >= 65) return { gp:7, lg:"B+", perf:"Fair" };
  if (percent >= 55) return { gp:6, lg:"B", perf:"Above Average" };
  if (percent >= 45) return { gp:5, lg:"C", perf:"Average" };
  if (percent >= 40) return { gp:4, lg:"P", perf:"Pass" };
  return { gp:0, lg:"F", perf:"Fail" };
}
