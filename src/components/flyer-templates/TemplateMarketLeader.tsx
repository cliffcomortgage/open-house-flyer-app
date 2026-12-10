import type { LoanOfficer, Realtor, CompanySettings, PropertyData, LoanScenario } from "@/types";
import { FlyerFooter } from "./FlyerFooter";
import { PositionableImage, type PhotoPosition } from "./PositionableImage";
import { formatCurrency, formatRate, formatTime } from "@/lib/utils";

interface TemplateMarketLeaderProps {
  propertyData: PropertyData;
  loanOfficer: LoanOfficer;
  realtor: Realtor | null;
  company: CompanySettings;
  qrCodeDataUrl: string | null;
  loanScenarios?: LoanScenario[];
  distributionState?: string | null;
  onPhotoPositionChange?: (photoUrl: string, position: PhotoPosition) => void;
}

function ScenarioColumn({
  scenario,
  primaryColor,
}: {
  scenario: LoanScenario;
  primaryColor: string;
}) {
  type Row = { label: string; value: string; note?: string };

  const isFHA = scenario.loanType === "FHA";
  const isVA = scenario.loanType === "VA";
  const financedFee = isFHA ? scenario.upfrontMip : isVA ? scenario.vaFundingFee : undefined;
  const fullyFinancedLoanAmount =
    scenario.loanAmount && financedFee ? scenario.loanAmount + financedFee : undefined;

  // Rate and APR are now plain rows in the same list as everything else —
  // they're informational, not the main advertised figure, so they no
  // longer get special oversized treatment.
  const rateRows: (Row | null)[] = [
    scenario.interestRate ? { label: "Rate", value: formatRate(scenario.interestRate) } : null,
    scenario.apr ? { label: "APR", value: formatRate(scenario.apr) } : null,
  ];

  const rows: Row[] = (isFHA
    ? [
        ...rateRows,
        scenario.downPaymentPercent !== undefined
          ? { label: "Down Payment", value: `${scenario.downPaymentPercent}%` }
          : null,
        scenario.loanAmount
          ? { label: "Base Loan Amount", value: formatCurrency(scenario.loanAmount) }
          : null,
        scenario.upfrontMip
          ? { label: "Upfront MIP (Financed)", value: formatCurrency(scenario.upfrontMip) }
          : null,
        fullyFinancedLoanAmount
          ? { label: "Fully Financed Loan Amount", value: formatCurrency(fullyFinancedLoanAmount) }
          : null,
        scenario.piPayment
          ? { label: "P&I", value: `${formatCurrency(scenario.piPayment)}/mo` }
          : null,
        scenario.taxesInsurance
          ? { label: "Taxes and Insurance", value: `${formatCurrency(scenario.taxesInsurance)}/mo` }
          : null,
        scenario.monthlyMip
          ? { label: "Monthly MIP", value: `${formatCurrency(scenario.monthlyMip)}/mo` }
          : null,
        scenario.hoaFee
          ? { label: "HOA", value: `${formatCurrency(scenario.hoaFee)}/mo` }
          : null,
      ].filter(Boolean)
    : isVA
    ? [
        ...rateRows,
        scenario.downPaymentPercent !== undefined
          ? { label: "Down Payment", value: `${scenario.downPaymentPercent}%` }
          : null,
        scenario.loanAmount
          ? { label: "Base Loan Amount", value: formatCurrency(scenario.loanAmount) }
          : null,
        scenario.vaFundingFee
          ? { label: "VA Funding Fee (Financed)", value: formatCurrency(scenario.vaFundingFee) }
          : null,
        fullyFinancedLoanAmount
          ? { label: "Fully Financed Loan Amount", value: formatCurrency(fullyFinancedLoanAmount) }
          : null,
        scenario.piPayment
          ? { label: "P&I", value: `${formatCurrency(scenario.piPayment)}/mo` }
          : null,
        scenario.taxesInsurance
          ? { label: "Taxes and Insurance", value: `${formatCurrency(scenario.taxesInsurance)}/mo` }
          : null,
        scenario.hoaFee
          ? { label: "HOA", value: `${formatCurrency(scenario.hoaFee)}/mo` }
          : null,
      ].filter(Boolean)
    : [
        ...rateRows,
        scenario.downPaymentPercent !== undefined
          ? { label: "Down Payment", value: `${scenario.downPaymentPercent}%` }
          : null,
        scenario.loanAmount
          ? { label: "Loan Amount", value: formatCurrency(scenario.loanAmount) }
          : null,
        scenario.piPayment
          ? { label: "P&I", value: `${formatCurrency(scenario.piPayment)}/mo` }
          : null,
        scenario.taxesInsurance
          ? { label: "Taxes and Insurance", value: `${formatCurrency(scenario.taxesInsurance)}/mo` }
          : null,
        scenario.miPayment
          ? {
              label: "MI",
              value: `${formatCurrency(scenario.miPayment)}/mo`,
              note: "MI quote based on estimated 700 credit score",
            }
          : null,
        scenario.usdaGuaranteeFee
          ? { label: "Upfront Guarantee Fee", value: formatCurrency(scenario.usdaGuaranteeFee) }
          : null,
        scenario.usdaAnnualFee
          ? { label: "Annual Fee", value: `${formatCurrency(scenario.usdaAnnualFee)}/mo` }
          : null,
        scenario.hoaFee
          ? { label: "HOA", value: `${formatCurrency(scenario.hoaFee)}/mo` }
          : null,
      ].filter(Boolean)) as Row[];

  return (
    <div
      style={{
        flex: 1,
        border: "1px solid #e2e8f0",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Label header */}
      <div
        style={{
          borderBottom: `2px solid ${primaryColor}`,
          padding: "7px 12px",
          background: "#fafafa",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "6px",
        }}
      >
        <div
          style={{
            fontSize: "9px",
            fontWeight: 700,
            color: primaryColor,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          {scenario.label ||
            [scenario.term && `${scenario.term}yr`, scenario.loanType]
              .filter(Boolean)
              .join(" ")}
        </div>
        {scenario.term && (
          <div
            style={{
              fontSize: "7.5px",
              color: "#64748b",
              background: "#eef2f6",
              padding: "2px 6px",
              borderRadius: "999px",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {scenario.term} year fixed rate
          </div>
        )}
      </div>

      {/* Breakdown rows */}
      <div style={{ padding: "6px 12px", flex: 1 }}>
        {rows.map((row, idx) => (
          <div key={idx} style={{ borderTop: idx > 0 ? "1px solid #f8fafc" : "none" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "2.5px 0",
                fontSize: "10px",
              }}
            >
              <span style={{ color: "#64748b" }}>{row.label}</span>
              <span style={{ fontWeight: 600, color: "#1e293b" }}>{row.value}</span>
            </div>
            {row.note && (
              <p style={{ fontSize: "7px", color: "#94a3b8", margin: "0 0 2px", lineHeight: 1.3 }}>
                {row.note}
              </p>
            )}
          </div>
        ))}

        {scenario.monthlyPayment && (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "5px 0 2px",
              borderTop: "1px solid #e2e8f0",
              marginTop: "3px",
            }}
          >
            <span style={{ fontSize: "9.5px", fontWeight: 700, color: "#0f172a" }}>Estimated Monthly Payment</span>
            <span
              style={{
                fontSize: "15px",
                fontWeight: 900,
                color: primaryColor,
                letterSpacing: "-0.5px",
              }}
            >
              {formatCurrency(scenario.monthlyPayment)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function TemplateMarketLeader({
  propertyData,
  loanOfficer,
  realtor,
  company,
  qrCodeDataUrl,
  loanScenarios,
  distributionState,
  onPhotoPositionChange,
}: TemplateMarketLeaderProps) {
  const primaryColor = realtor?.brandPrimary || company.primaryColor || "#0d0d0d";
  const photos = propertyData.photos || [];
  const scenarios = (loanScenarios || []).slice(0, 3);

  const formattedDate = propertyData.openHouseDate
    ? new Date(propertyData.openHouseDate + "T00:00:00").toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      })
    : null;

  const timeStr = [formatTime(propertyData.openHouseStartTime), formatTime(propertyData.openHouseEndTime)]
    .filter(Boolean)
    .join(" – ");

  const stats = [
    propertyData.bedrooms ? { label: "Beds", value: propertyData.bedrooms } : null,
    propertyData.bathrooms ? { label: "Baths", value: propertyData.bathrooms } : null,
    propertyData.squareFeet
      ? { label: "Sq Ft", value: propertyData.squareFeet.toLocaleString() }
      : null,
    propertyData.yearBuilt ? { label: "Built", value: propertyData.yearBuilt } : null,
    propertyData.garage ? { label: "Garage", value: propertyData.garage } : null,
    propertyData.stories ? { label: "Stories", value: propertyData.stories } : null,
    propertyData.units ? { label: "Units", value: propertyData.units } : null,
  ].filter(Boolean);

  const cityStateZipLine = [propertyData.city, propertyData.state, propertyData.zipCode]
    .filter(Boolean)
    .join(", ");
  const subAddressLine = [cityStateZipLine, propertyData.propertyType, propertyData.propertyUse]
    .filter(Boolean)
    .join(" · ");

  return (
    <div
      style={{
        width: "816px",
        height: "1056px",
        display: "flex",
        flexDirection: "column",
        background: "#ffffff",
        fontFamily: 'var(--font-sans), "Segoe UI", Arial, sans-serif',
        overflow: "hidden",
      }}
    >
      {/* Brand accent bar */}
      <div style={{ height: "3px", background: primaryColor, flexShrink: 0 }} />

      {/* Editorial header — white, generous padding */}
      <div style={{ padding: "18px 36px 0", flexShrink: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: primaryColor,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
              }}
            >
              {propertyData.headline || "Open House"}
            </div>
            {(formattedDate || propertyData.city) && (
              <div
                style={{ fontSize: "13px", color: "#475569", marginTop: "4px", fontWeight: 400 }}
              >
                {formattedDate ||
                  [propertyData.city, propertyData.state].filter(Boolean).join(", ")}
                {formattedDate && timeStr && (
                  <span style={{ color: "#94a3b8" }}> · {timeStr}</span>
                )}
              </div>
            )}
          </div>
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontSize: "50px",
                fontWeight: 900,
                color: "#0f172a",
                lineHeight: 1,
                letterSpacing: "-2px",
              }}
            >
              {propertyData.price ? formatCurrency(propertyData.price) : ""}
            </div>
            {propertyData.mlsNumber && (
              <div
                style={{ fontSize: "10px", color: "#94a3b8", marginTop: "3px", letterSpacing: "0.04em" }}
              >
                MLS# {propertyData.mlsNumber}
              </div>
            )}
          </div>
        </div>

        {/* Address */}
        <div style={{ marginTop: "10px" }}>
          <div style={{ fontSize: "17px", fontWeight: 700, color: "#0f172a" }}>
            {propertyData.address}
          </div>
          <div style={{ fontSize: "13px", color: "#64748b", marginTop: "2px" }}>
            {subAddressLine}
          </div>
        </div>
      </div>

      {/* Photo strip: 60% large + 40% two stacked */}
      <div
        style={{
          display: "flex",
          height: "210px",
          flexShrink: 0,
          gap: "2px",
          marginTop: "16px",
        }}
      >
        {/* Main photo */}
        <div
          style={{
            width: "60%",
            overflow: "hidden",
            flexShrink: 0,
            background: "#e8edf2",
          }}
        >
          {photos[0] ? (
            <PositionableImage
              src={photos[0]}
              alt="Property main"
              style={{ width: "100%", height: "100%" }}
              position={propertyData.photoPositions?.[photos[0]]}
              onPositionChange={
                onPhotoPositionChange ? (pos) => onPhotoPositionChange(photos[0], pos) : undefined
              }
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: "56px", opacity: 0.07 }}>🏡</span>
            </div>
          )}
        </div>

        {/* Two stacked photos */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "2px" }}>
          {[1, 2].map((idx) => (
            <div
              key={idx}
              style={{
                flex: 1,
                overflow: "hidden",
                background: "#e8edf2",
                opacity: idx === 2 ? 0.9 : 1,
              }}
            >
              {photos[idx] ? (
                <PositionableImage
                  src={photos[idx]}
                  alt={`Property ${idx + 1}`}
                  style={{ width: "100%", height: "100%" }}
                  position={propertyData.photoPositions?.[photos[idx]]}
                  onPositionChange={
                    onPhotoPositionChange
                      ? (pos) => onPhotoPositionChange(photos[idx], pos)
                      : undefined
                  }
                />
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontSize: "32px", opacity: 0.07 }}>🏡</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Stats strip */}
      {stats.length > 0 && (
        <div style={{ padding: "14px 36px 0", flexShrink: 0 }}>
          <div
            style={{
              display: "flex",
              borderTop: "1px solid #e2e8f0",
              paddingTop: "12px",
            }}
          >
            {stats.map((stat, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  textAlign: "center",
                  borderRight: idx < stats.length - 1 ? "1px solid #e2e8f0" : "none",
                  padding: "0 8px",
                }}
              >
                <div
                  style={{
                    fontSize: "22px",
                    fontWeight: 900,
                    color: "#0f172a",
                    lineHeight: 1,
                    letterSpacing: "-0.5px",
                  }}
                >
                  {stat!.value}
                </div>
                <div
                  style={{
                    fontSize: "8.5px",
                    color: "#94a3b8",
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    marginTop: "4px",
                  }}
                >
                  {stat!.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scenarios or description */}
      {scenarios.length > 0 ? (
        <>
          <div style={{ padding: "10px 36px 0", flexShrink: 0 }}>
            <div
              style={{
                fontSize: "9px",
                fontWeight: 700,
                color: "#94a3b8",
                textTransform: "uppercase",
                letterSpacing: "0.16em",
                marginBottom: "12px",
              }}
            >
              Financing Options
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              {scenarios.map((s, idx) => (
                <ScenarioColumn key={idx} scenario={s} primaryColor={primaryColor} />
              ))}
              {scenarios.length === 1 && <div style={{ flex: 2 }} />}
              {scenarios.length === 2 && <div style={{ flex: 1 }} />}
            </div>
            <p
              style={{
                fontSize: "7.5px",
                color: "#94a3b8",
                marginTop: "8px",
                lineHeight: "1.4",
              }}
            >
              *Rates shown for illustrative purposes only. Actual rates may vary. Contact your loan
              officer for a personalized quote.
            </p>
          </div>
          <div style={{ flex: 1 }} />
        </>
      ) : propertyData.description ? (
        <div style={{ padding: "18px 36px 0", flex: 1, minHeight: 0, overflow: "hidden" }}>
          <div
            style={{
              fontSize: `${propertyData.descriptionFontSize || 12}px`,
              color: "#475569",
              lineHeight: "1.72",
              display: "-webkit-box",
              WebkitLineClamp: 16,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {propertyData.description}
          </div>
        </div>
      ) : (
        <div style={{ flex: 1 }} />
      )}

      <FlyerFooter
        loanOfficer={loanOfficer}
        realtor={realtor}
        company={company}
        qrCodeDataUrl={qrCodeDataUrl}
        distributionState={distributionState}
        loanScenarios={scenarios}
      />
    </div>
  );
}
