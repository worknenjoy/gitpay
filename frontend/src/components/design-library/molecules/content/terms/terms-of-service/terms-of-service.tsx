import React from 'react'
import { FormattedMessage } from 'react-intl'
import BaseTerms from '../base-terms/base-terms'

type TermsOfServiceProps = {
  onArrowBack?: () => void
  onAgreeTerms?: () => void
  extraStyles?: boolean
}

const TermsOfService = ({ onArrowBack, onAgreeTerms, extraStyles }: TermsOfServiceProps) => {
  const content = `
  {br}
  Welcome to Gitpay! Gitpay is an online platform that connects contributors, maintainers, sponsors, and service providers so they can collaborate on open source and private projects and get paid for their work. Gitpay is operated by Alexandre Magno Consulting (CVR 46435508), Copenhagen, Denmark ("Gitpay", "we", "us"). By using our platform, you agree to the following terms and conditions:
  {br}
  {br}
  1. Account Creation: To use our platform, you must create an account. You agree to provide accurate and complete information when creating your account. You are responsible for maintaining the security of your account and any actions taken on your account.
{br}
{br}
2. Role of Gitpay: Gitpay acts only as an intermediary. We provide the technology that allows users to publish work, offer bounties, request payments, and pay each other. Gitpay is not a party to the agreements between users, does not sell the work, services, or files offered by users, and is not the employer or contractor of any user. Our only income from a transaction is the platform fee described in these terms.
{br}
{br}
3. Projects: Our platform allows maintainers to post projects and bounties for contributors to work on. You agree to use our platform only for lawful purposes and to follow any rules and guidelines set forth by the maintainers.
{br}
{br}
4. Bounties: Sponsors can offer bounties for the completion of tasks related to a project. You agree to offer bounties only for lawful tasks and to follow any rules and guidelines set forth by the maintainers. When a sponsor funds a bounty, the bounty amount is held on behalf of the sponsor and the contributor through our payment provider until the related work is accepted (for example, when the linked pull request is merged), and is then released to the contributor. If a bounty is not claimed, the amount may be refunded to the sponsor according to the platform rules. Bounty amounts held in this way belong to the users and are not Gitpay revenue.
{br}
{br}
5. Payment Requests: A payment request is an agreement directly between the user who requests the payment (the seller) and the user who pays it (the payer). The payment is charged on behalf of the seller and settled to the seller's connected payout account. The seller is solely responsible for the work, services, or files provided, for handling refunds and disputes related to the payment, and for any invoicing and tax obligations that apply to the sale.
{br}
{br}
6. Fees: Gitpay charges a platform fee for the use of the platform. The applicable fee is shown before a payment is confirmed. Payment processing fees from our payment providers may also apply.
{br}
{br}
7. Payments: Payments are processed by third-party payment providers, such as Stripe and Whop. Payouts may require you to complete identity verification and payout setup with the payment provider. You agree to pay the agreed-upon amount within the designated timeframe.
{br}
{br}
8. Taxes: Each user is responsible for their own taxes on amounts they pay or receive through the platform, including income tax, VAT, and sales tax. Gitpay is only responsible for taxes on its own platform fee.
{br}
{br}
9. Disputes: For bounties, in the event of a dispute between contributors, maintainers, and sponsors, Gitpay may act as a mediator and decide whether held bounty funds are released to the contributor or refunded to the sponsor. You agree to abide by the decision made by Gitpay in such disputes. For payment requests, disputes are between the seller and the payer. Gitpay may assist, but is not responsible for resolving them.
{br}
{br}
10. Refunds: Payments for completed and accepted work are non-refundable. This does not affect rights provided by applicable law. Fraudulent, duplicate, or undelivered transactions may be refunded after review. Refunds for payment requests are the responsibility of the seller.
{br}
{br}
11. Intellectual Property: You retain ownership of any intellectual property you create while using our platform. You agree to grant maintainers and sponsors a non-exclusive license to use any intellectual property you create while working on a project.
{br}
{br}
12. Termination: We reserve the right to terminate your account at any time if we believe you have violated these terms and conditions.
{br}
{br}
13. Limitation of Liability: Our platform is provided on an "as is" basis without warranties of any kind, either express or implied. Gitpay is not responsible for the quality, legality, or delivery of work exchanged between users. We are not liable for any damages arising out of your use or inability to use our platform.
{br}{br}
14. Governing Law: These terms and conditions shall be governed by and construed in accordance with the laws of Denmark.
{br}{br}
15. Changes: We reserve the right to modify these terms and conditions at any time. We will notify you of any changes via email or through our platform.
{br}{br}
By using our platform, you agree to these terms and conditions. If you do not agree, you may not use our platform.
{br}{br}`

  return (
    <>
      <BaseTerms
        title={<FormattedMessage id="terms-of-service.title" defaultMessage="Terms of service" />}
        subtitle={
          <FormattedMessage id="terms-of-service.subtitle" defaultMessage="About the terms" />
        }
        updated={
          <FormattedMessage id="terms-of-service.date" defaultMessage="Updated 2 December, 2026" />
        }
        content={
          <FormattedMessage
            id="terms-of-service.content"
            defaultMessage={content}
            values={{ br: <br /> }}
          />
        }
        extraStyles={extraStyles}
        onArrowBack={onArrowBack}
        onAgreeTerms={onAgreeTerms}
      />
    </>
  )
}

export default TermsOfService
