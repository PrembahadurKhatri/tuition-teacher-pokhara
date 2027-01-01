/**
 * Mountain-ridge divider: blue Himalayan peaks (with a fishtail summit like
 * Machhapuchhre) behind rolling yellow hills. Sits on top of a yellow section
 * and rises into the section above it.
 */
export function Ridge() {
  return (
    <svg className="hl-ridge" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden focusable="false">
      {/* far range, lighter blue */}
      <path
        className="hl-ridge__far"
        d="M0 120V70L110 52L200 66L300 40L380 58L470 44L560 60L620 50L700 34L800 56L900 42L980 60L1080 36L1160 54L1250 44L1340 62L1440 48V120Z"
      />
      {/* main range */}
      <path
        className="hl-ridge__main"
        d="M0 120V84L90 60L150 72L250 38L320 58L400 30L470 52L560 40L640 62L690 26L712 6L726 24L742 2L790 40L870 30L950 54L1040 28L1120 50L1210 34L1300 58L1370 44L1440 56V120Z"
      />
      {/* snow caps */}
      <path
        className="hl-ridge__snow"
        d="M690 26L712 6L726 24L742 2L790 40L768 34L752 42L736 32L720 40L704 32ZM372 42L400 30L428 44L414 40L400 46L386 40ZM1012 40L1040 28L1068 42L1054 38L1040 44L1026 38ZM226 50L250 38L276 52L262 48L250 54L238 48Z"
      />
      {/* near yellow hills */}
      <path
        className="hl-ridge__near"
        d="M0 120V98C90 88 170 102 260 92S420 78 510 88S660 104 760 90S920 76 1010 86S1180 102 1270 90S1380 82 1440 88V120Z"
      />
    </svg>
  );
}
